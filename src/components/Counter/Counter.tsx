import { component$, useStore } from "@builder.io/qwik";

export const Counter = component$(() => {
  const count = useStore({ value: 0 });

  return (
    <div class="flex flex-col items-center gap-4 p-6 bg-white rounded-lg shadow-md w-80 mx-auto">
      <button
        class="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        onClick$={() => count.value++}
      >
        Натисни: {count.value}
      </button>
      <button
        class="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
        onClick$={() => count.value = 0}
      >
        Reset
      </button>
      <button
        class="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        onClick$={() => alert('Qwik це швидко')}
      >
        Qwik це швидко
      </button>
    </div>
  );
});