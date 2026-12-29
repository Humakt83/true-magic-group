<!-- @migration-task Error while migrating Svelte code: Cannot use `export let` in runes mode — use `$props()` instead
https://svelte.dev/e/legacy_export_invalid -->
<script>
  import { isValid, parse, format } from 'date-fns';
  import Dialog from '$lib/Dialog.svelte';

  export let gallery;

  let dialog;
  let modalImage = null;

  const images = import.meta.glob("$lib/images/Gallery/*.jpg", {
    eager: true,
    import: "default",
  });

  function findMatchingImage(imageName) {
    return images[Object.keys(images).find((i) => i.includes(imageName))];
  }

  function parseDate(imageDate) {
    const parsed = imageDate ? parse(imageDate, 'yyyy:MM:dd HH:mm:ss', new Date()) : null
    return parsed && isValid(parsed)? format(parsed, 'dd.MM.yyyy') : '';
  }

  function sortImages(asc = false) {
    gallery = gallery.sort((first, second) => {  
      const valueForNull = asc ? Infinity : -Infinity;
      const firstValue = first.created ? parse(first.created, 'yyyy:MM:dd HH:mm:ss', new Date()).getTime() : valueForNull
      const secondValue = second.created ? parse(second.created, 'yyyy:MM:dd HH:mm:ss', new Date()).getTime() : valueForNull
      return asc ? firstValue - secondValue : secondValue - firstValue;
    })
  }

  function zoomImage(image) {
    modalImage = image;
    dialog.showModal();
  }

  sortImages();
</script>

<main>
  <button on:click={() => sortImages()}>Uusin ↓</button>
  <button on:click={() => sortImages(true)}>Vanhin ↑</button>
  <div class="gallery">
    {#each gallery as image}
    <div class="imageContainer">
      <span>{image.imageName.split('.')[0]}</span>
      <img src={`${findMatchingImage(image.imageName)}`} alt={image.imageName} on:click={() => zoomImage(image)}/>
      <span>{parseDate(image.created)}</span>
    </div>
    {/each}
  </div>
</main>

<Dialog bind:dialog>
  {#if !!modalImage}
    <h2 class="modal-header">{modalImage.imageName.split('.jpg')[0]}</h2>
    <img class="modal-image" src={`${findMatchingImage(modalImage?.imageName)}`} alt={modalImage?.imageName} />
  {/if}
</Dialog>

<style lang="scss" scoped>
  @import "../../vars.scss";
  main {
    margin: 0 auto;
    button {
      padding: 0.3rem 0.6rem;
      font-weight: 600;
      background-color: $background-color;
      border-color: $background-color2;
    }
    .gallery {
      margin-top: 2rem;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      row-gap: 1rem;
      column-gap: 1rem;
      .imageContainer {
        display: flex;
        flex-direction: column;
        border: 3px solid $background-color2;
        border-radius: $border-radius;
        padding: 2px 3px;
        background-color: $paragraph-bg-color;
        span {
          font-weight: 600;
          font-size: large;
        }
        img {
          padding: 0.3rem 0;
          max-width: 400px;
          max-height: 400px;
        }
      }
      @media screen and (max-width: 600px) {
        grid-template-columns: 100%;
        .imageContainer {
          img {
            max-width: 100%;
            max-height: 100%;
          }
        }
      }
    }
  }

  .modal-image {
    max-width: 1200px;
    max-height: 1200px;

    @media screen and (max-width: 600px) {
      max-width: 100%;
      max-height: 100%;
    }
  }
</style>
