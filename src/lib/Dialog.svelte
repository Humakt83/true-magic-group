<script>
	export let dialog;
</script>

<dialog bind:this={dialog} on:close on:click={() => dialog.close()}>
  <slot />
</dialog>

<style lang="scss" scoped>
  @import "../vars.scss";
    dialog {
        max-width: 95%;
        border-radius: $border-radius;
        border: none;
        padding: 0;
        background-color: $background-color;
    }
    dialog::backdrop {
        background: rgba(0, 0, 0, 0.7);
    }
    dialog > div {
        padding: 1em;
    }
    dialog[open] {
        animation: zoom 0.7s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    @keyframes zoom {
        from {
            transform: scale(0.95);
        }
        to {
            transform: scale(1);
        }
    }
    dialog[open]::backdrop {
        animation: fade 0.7s ease-out;
    }
    @keyframes fade {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
</style>
