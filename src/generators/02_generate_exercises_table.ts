import { CA, Generator } from 'bnjsx';

/**
 * This is a base generator template for managing database tables.
 *
 * @extends `Generator`
 */
class ExercisesTableGenerator extends Generator {
  /**
   * Creates a generator instance.
   */
  constructor() {
    super();

    // The table name associated with this generator.
    this.set.table('exercises');
  }

  /**
   * Creates the `exercises` table.
   */
  public create(): Promise<void> {
    return this.schema(
      this.primaryKey(), // Primary key column
      this.createdAt(), // CreatedAt column
      this.updatedAt(), // UpdatedAt column

      // Add more columns here...
      this.column('user_id').fk().ref('users', 'id').onDelete(CA).onUpdate(CA),
      this.column('description').text().notNull(),
      this.column('duration').smallInt().notNull(),
      this.column('date').date().notNull()
    );
  }
}

export default new ExercisesTableGenerator();
