<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="-translate-y-[150%] opacity-0"
    leave-active-class="transition duration-300 ease-in"
    leave-to-class="-translate-y-[150%] opacity-0"
  >
    <div
      v-if="visible"
      role="alert"
      class="fixed z-50 top-3 inset-x-3 mx-auto max-w-lg flex items-start gap-3 rounded-lg p-3 pl-4 shadow-lg backdrop-blur bg-gray-900/90 text-gray-50 dark:bg-gray-50/90 dark:text-gray-900"
    >
      <InformationCircleIcon class="h-6 w-6 flex-none" />
      <i18n-t keypath="outdated" tag="p" class="grow text-sm leading-6">
        <template #link>
          <a href="https://rufusmai.com" class="font-semibold underline underline-offset-2">{{ $t('newerVersion') }}</a>
        </template>
      </i18n-t>
      <button
        type="button"
        :aria-label="$t('close')"
        class="flex-none rounded-md p-0.5 text-gray-300 hover:text-white dark:text-gray-600 dark:hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-500"
        @click="visible = false"
      >
        <XMarkIcon class="h-5 w-5" />
      </button>
    </div>
  </Transition>
</template>

<script setup>
import { InformationCircleIcon, XMarkIcon } from '@heroicons/vue/24/outline'

// Shown after mount rather than prerendered, so it slides in from the top
// instead of being there from the first paint.
const visible = ref(false)

onMounted(() => {
  setTimeout(() => {
    visible.value = true
  }, 300)
})
</script>
