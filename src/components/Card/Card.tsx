import { component$, useStore } from "@builder.io/qwik";

export const Card = component$(() => {
  const card = useStore({ title: "Card Title", content: "This is the card content." });

  return (
    <div class="w-[300px] h-[350px] flex flex-col shadow-md rounded-lg p-6 max-w-sm mx-auto bg-red-500">
     
     <div class="w-full h-[50%] flex items-center justify-center">
     <div class="bg-white w-[120px] h-[120px] rounded-full"></div>


</div>

 <h2 class="text-center">John Britex</h2>

 <h2 class="pl-4">Loc: London</h2>

 <div class="w-full flex items-center justify-evenly mt-4">

<button class="w-[100px] h-[30px] bg-green-500 text-white rounded hover:bg-green-600" onClick$={() => alert('add')}>add</button>

<button class="w-[100px] h-[30px] bg-green-500 text-white rounded hover:bg-green-600">message</button>


 </div>


    </div>
  );
} );