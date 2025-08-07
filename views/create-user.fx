$render('layout', title="Create user")
$replace('body')
<div class="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
  <h1 class="text-2xl font-bold mb-6 text-center">Create a New User</h1>
  <form action="/api/users" method="POST" class="space-y-4">
    <div>
      <label class="block mb-1 font-medium">Username</label>
      <input type="text" name="username"
        class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" />
    </div>
    <button type="submit"
      class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Create
      User</button>
  </form>
</div>
$endreplace
$endrender