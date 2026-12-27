<script>
  export let gallery;

  const images = import.meta.glob(
    '$lib/images/Gallery/*.jpg',
    { eager: true, import: 'default' },
  );

  function findMatchingImage(imageName) {
    return images[Object.keys(images).find(i => i.includes(imageName))];
  }

</script>

<main>
  {#each gallery as image}
  <img src={`${findMatchingImage(image.imageName)}`} alt={image.imageName} />
  {/each}
</main>

<style lang="scss" scoped>
  @import '../../vars.scss';
  main {
    margin: 0 auto;
  }
</style>