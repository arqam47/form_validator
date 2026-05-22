const form = document.getElementById('registration-form')
const username = document.getElementById('username')
const email = document.getElementById('email')
const password = document.getElementById('password')
const confirmPassword = document.getElementById('confirmPassword')

form.addEventListener('submit', register)

username.addEventListener('input', checkName)
email.addEventListener('input', checkMail)
password.addEventListener('input', checkPass)
confirmPassword.addEventListener('input', checkConfirmPass)

function register (e) {
  e.preventDefault()

  const isNameValid = checkName()
  const isMailValid = checkMail()
  const isPassValid = checkPass()
  const isConfirmPassValid = checkConfirmPass()

  if (isNameValid && isMailValid && isPassValid && isConfirmPassValid) {
    alert('Registration successful')
    form.reset()
    clearStyles()
  }
}

function checkName () {
  const usernameInput = username.value.trim()
  const small = username.parentElement.querySelector('small')

  if (usernameInput.length < 3) {
    small.innerHTML = 'Username must be at least 3 characters'
    username.parentElement.classList.add('error')
    username.parentElement.classList.remove('success')
    return false
  } else {
    small.innerHTML = ''
    username.parentElement.classList.remove('error')
    username.parentElement.classList.add('success')
    return true
  }
}

function checkMail () {
  const emailInput = email.value.trim()
  const small = email.parentElement.querySelector('small')

  if (!emailInput.includes('@') || !emailInput.includes('.')) {
    small.innerHTML = 'Please enter a valid email'
    email.parentElement.classList.add('error')
    email.parentElement.classList.remove('success')
    return false
  } else {
    small.innerHTML = ''
    email.parentElement.classList.remove('error')
    email.parentElement.classList.add('success')
    return true
  }
}

function checkPass () {
  const passInput = password.value
  const small = password.parentElement.querySelector('small')

  if (passInput.length < 6) {
    small.innerHTML = 'Password must be at least 6 characters'
    password.parentElement.classList.add('error')
    password.parentElement.classList.remove('success')
    return false
  } else {
    small.innerHTML = ''
    password.parentElement.classList.remove('error')
    password.parentElement.classList.add('success')
    return true
  }
}

function checkConfirmPass () {
  const confirmPassInput = confirmPassword.value
  const small = confirmPassword.parentElement.querySelector('small')

  if (confirmPassInput !== password.value || confirmPassInput === '') {
    small.innerHTML = 'Passwords do not match'
    confirmPassword.parentElement.classList.add('error')
    confirmPassword.parentElement.classList.remove('success')
    return false
  } else {
    small.innerHTML = ''
    confirmPassword.parentElement.classList.remove('error')
    confirmPassword.parentElement.classList.add('success')
    return true
  }
}

function clearStyles () {
  const formGroups = document.querySelectorAll('.form-group')
  formGroups.forEach(group => {
    group.classList.remove('error', 'success')
    const small = group.querySelector('small')
    if (small) small.innerHTML = ''
  })
}
