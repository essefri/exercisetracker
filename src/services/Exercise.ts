import { Request, Response, Service, UTC } from 'bnjsx';

/**
 * Exercise Service for managing users and their exercises.
 * Handles creating users, adding exercises, and fetching logs.
 */
export class Exercise extends Service {
  constructor(request: Request, response: Response) {
    super(request, response);

    /**
     * GET `/`
     * Renders the Create User form.
     */
    this.get('/', async () => this.response.render('create-user'));

    /**
     * GET `/add-exercise`
     * Renders the Add Exercise form.
     */
    this.get('/add-exercise', async () => this.response.render('add-exercise'));

    this.get('/api/users', this.read);
    this.post('/api/users', this.create);

    this.get('/api/users/:id/logs', this.log);
    this.post('/api/users/:id/exercises', this.exercise);
  }

  /**
   * POST `/api/users`
   * Creates a new user if the username doesn't already exist.
   *
   * @returns The created or existing user object with `_id` and `username`.
   */
  public create = async () => {
    const { validate, fail, get } = this.validator(({ field }) => {
      field('username').required().username();
    });

    await validate();
    if (fail()) return this.response.json({ error: get().firstError() });

    const user = await this.fetch('users')
      .where('username', get('username'))
      .first();

    if (user) {
      return this.response.json({
        _id: user.id.toString(),
        username: user.username,
      });
    }

    const _id = await this.table('users').insert({
      username: get('username'),
      created_at: UTC.get.datetime(),
    });

    return this.response.json({
      _id: _id.toString(),
      username: get('username'),
    });
  };

  /**
   * GET `/api/users`
   * Fetches all users in the database.
   *
   * @returns An array of users with `_id` and `username` properties.
   */
  public read = async () => {
    const users = await this.fetch('users').only('id', 'username').all();

    return this.response.json(
      users.map((user) => ({
        _id: user.id.toString(),
        username: user.username,
      }))
    );
  };

  /**
   * POST `/api/users/:id/exercises`
   * Adds a new exercise for the given user.
   *
   * @param id User ID from the URL params.
   * @body `description` - Description of the exercise.
   * @body `duration` - Duration of the exercise in minutes.
   * @body `date` - Optional date in YYYY-MM-DD format. Defaults to today.
   *
   * @returns User object with the added exercise details.
   */
  public exercise = async () => {
    const id = this.params.ensure('id').id().get();
    if (!id) return this.response.json({ error: 'Invalid ID' });

    const { validate, fail, get } = this.validator(({ field }) => {
      field('description').required();
      field('duration').required().number();
      field('date').date(); // ensure the date is parsable
    });

    await validate();
    if (fail()) return this.response.json({ error: get().firstError() });

    const user = await this.find('users').one(id);
    if (!user) return this.response.json({ error: 'Invalid ID' });

    const { description, duration } = get().fields();
    const date = (get('date') || UTC.get.date()) as string;

    await this.table('exercises').insert({
      user_id: id,
      description,
      duration,
      date,
    });

    return this.response.json({
      _id: id.toString(),
      username: user.username,
      description,
      duration: Number(duration),
      date: new Date(date).toDateString(),
    });
  };

  /**
   * GET `/api/users/:id/logs`
   * Retrieves the exercise log for a specific user, optionally filtered by date range and limit.
   *
   * @param id - User ID from the URL params.
   * @query `from` - Optional start date (YYYY-MM-DD).
   * @query `to` - Optional end date (YYYY-MM-DD).
   * @query `limit` - Optional limit for number of log entries returned.
   *
   * @returns User object with `_id`, `username`, `count`, and `log` array.
   */
  public log = async () => {
    const id = this.params.ensure('id').id().get();
    if (!id) return this.response.json({ error: 'Invalid ID' });

    const user = await this.find('users').one(id);
    if (!user) return this.response.json({ error: 'Invalid ID' });

    const from = this.query.get<string>('from');
    const to = this.query.get<string>('to');
    const limit = this.query.ensure('limit').number().get();

    const logs = await this.fetch('exercises')
      .only('duration', 'description', 'date')
      .where('user_id', id)
      .andWhen(from, (col) => col('date').greaterThan(from))
      .andWhen(to, (col) => col('date').lessThan(to))
      .if(limit, (query) => query.limit(limit))
      .all();

    return this.response.json({
      _id: user.id.toString(),
      username: user.username,
      count: logs.length,
      log: logs.map((e) => ({
        description: e.description,
        duration: Number(e.duration),
        date: new Date(e.date).toDateString(),
      })),
    });
  };
}
