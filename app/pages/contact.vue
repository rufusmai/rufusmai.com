<template>
  <div class="content-wrapper block h-full mx-auto w-full">
    <div class="max-w-md mx-auto sm:m-0 text-center sm:text-left">
      <div>
        <ChatBubbleLeftRightIcon class="chat-icon hidden sm:block -m-1.52 mb-3 w-[100px] h-[100px]" />

        <h2 class="font-bold text-3xl">
          {{ $t('sendMessage') }}
        </h2>
        <p class="text-gray-400 mt-2">
          {{ $t('messageInfo') }}<br>
          {{ $t('answer') }}
        </p>
      </div>

      <form @submit.prevent>
        <VeeField v-slot="{ field, meta }" name="name" :rules="required">
          <label for="name" class="hidden">{{ $t('name') }}</label>
          <input
            id="name"
            v-bind="field"
            v-model="form.name"
            type="text"
            autocomplete="name"
            :placeholder="$t('name')"
            autofocus
            class="mt-4 bg-white/50 dark:bg-gray-800/50"
            :class="fieldClasses(meta)"
          >
        </VeeField>

        <VeeField v-slot="{ field, meta }" name="email" :rules="required">
          <label for="email" class="hidden">{{ $t('email') }}</label>
          <input
            id="email"
            v-bind="field"
            v-model="form.email"
            type="email"
            autocomplete="email"
            :placeholder="$t('email')"
            class="mt-4 bg-white/50 dark:bg-gray-800/50"
            :class="fieldClasses(meta)"
          >
        </VeeField>

        <VeeField v-slot="{ field, meta }" name="message" :rules="required" class="my-2">
          <label for="message" class="hidden">{{ $t('message') }}</label>
          <textarea
            id="message"
            v-bind="field"
            v-model="form.message"
            minlength="10"
            rows="3"
            :placeholder="$t('message')"
            class="block mt-4 bg-white/50 dark:bg-gray-800/50"
            :class="fieldClasses(meta)"
          />
        </VeeField>

        <BaseButton
          type="submit"
          class="mt-3 inline-flex text-xl"
          disabled
        >
          <ChatBubbleLeftEllipsisIcon class="inline mr-2 h-5 w-5" />
          {{ $t('send') }}
        </BaseButton>
        <i18n-t keypath="formDisabled" tag="small" class="block mt-2 text-gray-500 dark:text-gray-400">
          <template #link>
            <a href="https://rufusmai.com" class="underline hover:text-gray-700 dark:hover:text-gray-200">rufusmai.com</a>
          </template>
        </i18n-t>
      </form>
    </div>
  </div>
</template>

<script>
import { ChatBubbleLeftEllipsisIcon, ChatBubbleLeftRightIcon } from '@heroicons/vue/24/outline'
import { Field as VeeField } from 'vee-validate'
import BaseButton from '../components/Button.vue'

// This is an outdated version of the site, so the form only stays for the look:
// the send button is disabled and there is no endpoint behind it any more.
export default {
  name: 'ContactPage',
  components: { BaseButton, ChatBubbleLeftEllipsisIcon, ChatBubbleLeftRightIcon, VeeField },
  data () {
    return {
      form: {
        name: '',
        email: '',
        message: ''
      }
    }
  },
  computed: {
    required () {
      // vee-validate 4 ships no built-in rules; `required` was the only one used.
      return value => (value !== undefined && value !== null && String(value).trim() !== '') || this.$t('validation.required', { _field_: '' })
    }
  },
  methods: {
    fieldClasses (meta) {
      if (!meta.dirty && !meta.touched) {
        return ''
      }

      return meta.valid
        ? 'border-green-600 bg-green-100 dark:border-green-600 dark:bg-green-900'
        : 'border-red-600 bg-red-100 dark:border-red-600 dark:bg-red-900'
    }
  }
}
</script>

<style scoped>
.chat-icon path {
  stroke-width: 1.25 !important;
}
</style>
