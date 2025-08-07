$render('layout', title="Add Exercise")
$replace('body')
<div class="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
  <h1 class="text-2xl font-bold mb-6 text-center">Add Exercise</h1>
  <form action="/api/users/your_user_id_here/exercises" method="POST"
    class="space-y-4">
    <div>
      <label class="block mb-1 font-medium">User ID</label>
      <input type="text" name="_id" required placeholder="Paste User ID here"
        class="w-full px-4 py-2 border rounded-lg" />
    </div>
    <div>
      <label class="block mb-1 font-medium">Description</label>
      <input type="text" name="description" required
        class="w-full px-4 py-2 border rounded-lg" />
    </div>
    <div>
      <label class="block mb-1 font-medium">Duration (minutes)</label>
      <input type="number" name="duration" required
        class="w-full px-4 py-2 border rounded-lg" />
    </div>
    <div>
      <label class="block mb-1 font-medium">Date (optional)</label>
      <input type="date" name="date"
        class="w-full px-4 py-2 border rounded-lg" />
    </div>
    <button type="submit"
      class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Add
      Exercise</button>
  </form>
</div>
$endreplace
$endrender