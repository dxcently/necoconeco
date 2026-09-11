<script lang="ts">
  // Stub — real keys, audio and octave switch arrive in roadmap step 4.
  let { octave = 3 }: { octave?: number } = $props();
</script>

<div class="piano" data-octave={octave}>
  <span class="oct">OCT {octave}</span>
  <span class="keys">♪ piano goes here</span>
</div>

<style>
  .piano { display: inline-flex; gap: 1rem; align-items: center; padding: 1rem 1.5rem; border-radius: 12px;
           background: #1b1f26; color: #dfe7f0; box-shadow: 0 12px 30px rgb(0 0 0 / .35); }
  .oct { font: 600 .75rem/1 monospace; padding: .25rem .5rem; border-radius: 4px; background: #0a0c10; color: #7ecbff; }
</style>
