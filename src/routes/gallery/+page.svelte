<script>

import gallery from '$lib/resources/gallery.json';
import Gallery from './Gallery.svelte';

gallery.sort((first, second) => {  
  return new Date(second.created ?? Infinity).getTime() - new Date(first.created ?? Infinity).getTime();
})
</script>
<main>
  <h2 id="events">Galleria</h2>
  <Gallery gallery={gallery}></Gallery>
</main>