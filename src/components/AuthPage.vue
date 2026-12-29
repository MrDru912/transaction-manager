<template>
  <div class="auth-container">
    <div class="tabs" role="group" aria-label="Authentication mode">
      <button
        type="button"
        :class="{ active: mode === 'login' }"
        :aria-pressed="mode === 'login'"
        :disabled="loading"
        @click="switchMode('login')"
      >
        Login
      </button>
      <button
        type="button"
        :class="{ active: mode === 'register' }"
        :aria-pressed="mode === 'register'"
        :disabled="loading"
        @click="switchMode('register')"
      >
        Register
      </button>
    </div>

    <form @submit.prevent="submit">
      <div class="field">
        <label>Email</label>
        <!-- <input v-model="email" type="email" placeholder="you@example.com" required /> -->
        <MyInput v-model="email" type="email" placeholder="you@example.com" required />
      </div>
      <div class="field">
        <label>Password</label>
        <!-- <input v-model="password" type="password" placeholder="••••••••" required /> -->
        <MyInput
          v-model="password"
          :type="showPassword ? 'text' : 'password'"
          placeholder="your password"
          required
        >
          <template #append>
            <button
              class="password-toggle"
              type="button"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              @click="showPassword = !showPassword"
            >
              <v-icon v-if="!showPassword" size="26">mdi-eye</v-icon>
              <v-icon v-else size="26">mdi-eye-off</v-icon>
            </button>
          </template>
        </MyInput>
      </div>
      <div class="field">
        <MyBtn type="submit" :disabled="loading"  variant="filled" color="var(--grey)" hover-color="var(--accent-color)" :width="60">
          {{ loading ? 'Loading...' : mode === 'login' ? 'Login' : 'Register' }}
        </MyBtn>
      </div>
      <p v-if="errors.length" class="error" role="alert">
        <div v-for="error in errors" :key="error">{{ error }}</div>
      </p>
      <p v-if="isInvalidCredentials" class="register-prompt">
        Don't have an account?
        <button type="button" @click="switchMode('register')">Register</button>
      </p>
      <p v-if="successMessage" class="success">{{ successMessage }}</p>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, Ref, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQueryClient } from '@tanstack/vue-query'
import { authApi } from '../api/auth'
import MyBtn from '../components/MyBtn.vue'
import MyInput from '../components/MyInput.vue'
import { categoryKeys } from '../composables/useCategories'
import { transactionKeys } from '../composables/useTransactions'

const router = useRouter()
const queryClient = useQueryClient()

const mode = ref<'login' | 'register'>('login')
const email = ref('')
const password = ref('')
const loading = ref(false)
const errors: Ref<string[]>= ref([])
const successMessage = ref('')

const showPassword = ref(false)

const isInvalidCredentials = computed(() =>
  mode.value === 'login' && errors.value.some((e) => e.trim().toLowerCase() === 'invalid credentials')
)

function switchMode(nextMode: 'login' | 'register') {
  mode.value = nextMode
  errors.value = []
  successMessage.value = ''
}

function validateEmail(email: string, errors: string[]): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    errors.push('Please enter a valid email address.')
    return false
  }
  return true
}

function validatePasswordOnRegister(password: string, errors: string[]): boolean {
  let passwordIsValid = true
  if (password.length < 6) {
    errors.push('Password must be at least 6 characters long.')
    passwordIsValid = false
  }
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/
  if (!passwordRegex.test(password)) {
    errors.push('Password must contain at least one uppercase letter, one lowercase letter, and one number.')
    passwordIsValid = false
  }
  return passwordIsValid
}

async function submit() {
  errors.value = []
  successMessage.value = ''
  loading.value = true

  try {
    if (!validateEmail(email.value, errors.value))
    {
      return
    }

    if (mode.value === 'login') {
      const response = await authApi.login({ email: email.value, password: password.value })
      queryClient.removeQueries({ queryKey: transactionKeys.all })
      queryClient.removeQueries({ queryKey: categoryKeys.all })
      localStorage.setItem('access_token', response.accessToken)
      localStorage.setItem('refresh_token', response.refreshToken)
      await router.push('/transactions')
    } else {
      if (!validatePasswordOnRegister(password.value, errors.value)) {
        return
      }
      const response = await authApi.register({ email: email.value, password: password.value })
      queryClient.removeQueries({ queryKey: transactionKeys.all })
      queryClient.removeQueries({ queryKey: categoryKeys.all })
      localStorage.setItem('access_token', response.accessToken)
      localStorage.setItem('refresh_token', response.refreshToken)
      await router.push('/transactions')
    }
  } catch (e: any) {
    errors.value.push(e.response?.data?.message ?? 'Something went wrong')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  max-width: 400px;
  margin: 4rem auto;
  padding: 2rem;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
}

.tabs {
  display: flex;
  margin-bottom: 1.5rem;
  background-color: var(--accent-bg-color);
}

.tabs button {
  flex: 1;
  padding: 0.75rem;
  background: none;
  border: none;
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
  cursor: pointer;
}

.tabs button.active {
  color: #111;
  background: var(--accent-bg-color);
  box-shadow: inset 0 -2px 0 var(--accent-color);
}

.tabs button:disabled {
  cursor: default;
}

.field {
  margin-bottom: 1rem;
}

.field label {
  display: block;
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 6px;
}

.field input {
  width: 100%;
  padding: 10px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
}

/* form button[type="submit"] {
  width: 100%;
  padding: 10px;
  background: #111;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  margin-top: 0.5rem;
}

form button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
} */

.error {
  color: #dc2626;
  font-size: 13px;
  margin-top: 0.75rem;
}

.register-prompt {
  font-size: 13px;
  margin-top: 0.5rem;
}

.register-prompt button {
  padding: 0;
  border: 0;
  background: none;
  color: var(--accent-color);
  font: inherit;
  text-decoration: underline;
  cursor: pointer;
}

.success {
  color: #16a34a;
  font-size: 13px;
  margin-top: 0.75rem;
}

.password-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  background: none;
  border: none;
  color: #555;
  cursor: pointer;
}

</style>