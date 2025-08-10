import { component$ } from "@builder.io/qwik";
import { Hello } from "../components/Hellow/Hellow";
import { Counter } from "../components/Counter/Counter";
import { Card } from "../components/Card/Card";

export default component$(() => {
  return (
    <>
      <Hello />
      <Counter />
      <Card />
     
    </>
  );
});