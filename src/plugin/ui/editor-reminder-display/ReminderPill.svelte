<script lang="typescript">
  import "./reminder-pill.css";
  import type { PillStatus } from "model/pill-style";
  import { createEventDispatcher } from "svelte";

  export let label: string;
  export let title: string;
  export let icon: string = "";
  export let status: PillStatus = "upcoming";
  export let showStateStyles: boolean = true;

  const dispatch = createEventDispatcher<{ activate: void }>();

  function handleActivate(e: Event) {
    e.preventDefault();
    e.stopPropagation();
    dispatch("activate");
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      dispatch("activate");
    }
  }
</script>

<span
  class="reminder-pill"
  class:reminder-pill--upcoming={showStateStyles && status === "upcoming"}
  class:reminder-pill--due-soon={showStateStyles && status === "due-soon"}
  class:reminder-pill--overdue={showStateStyles && status === "overdue"}
  role="button"
  tabindex="0"
  aria-label={title}
  {title}
  on:click={handleActivate}
  on:keydown={handleKeydown}
  on:mousedown|preventDefault|stopPropagation
>
  {#if icon}
    <span class="reminder-pill-icon" aria-hidden="true">{icon}</span>
  {/if}
  <span class="reminder-pill-text">{label}</span>
</span>
