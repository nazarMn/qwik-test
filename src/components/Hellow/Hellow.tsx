import { component$ } from '@builder.io/qwik';

export const Hello = component$(() => {
  return (
    <div>
      <h1 class="bg-red-500">Hello, World!</h1>
    </div>
  );
});