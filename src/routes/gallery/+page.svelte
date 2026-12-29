<script>

import gallery from '$lib/resources/gallery.json';
import Gallery from './Gallery.svelte';

</script>
<main>
  <h2 id="gallery">Galleria</h2>
  <Gallery gallery={gallery}></Gallery>
</main>