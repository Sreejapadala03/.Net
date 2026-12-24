
import {
  AbstractControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

// 1. Name Validator
export function nameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');

    if (!value.trim()) {
      return null;
    }

    return /^[A-Za-z]+(?: [A-Za-z]+)*$/.test(value)
      ? null
      : { invalidName: true };
  };
}

// 2. Email Domain Validator
export function emailDomainValidator(
  allowedDomains: string[] = ['gmail.com', 'outlook.com', 'yahoo.com']
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').trim();

    if (!value) {
      return null;
    }

    const domain = value.split('@').pop()?.toLowerCase();

    return domain && allowedDomains.map(d => d.toLowerCase()).includes(domain)
      ? null
      : { invalidEmailDomain: true };
  };
}

// 3. Password Strength Validator
export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');

    if (!value) {
      return null;
    }

    const errors = {
      minLength: value.length >= 6,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      specialCharacter: /[^A-Za-z0-9\s]/.test(value),
      noWhitespace: !/\s/.test(value)
    };

    const failedRequirements = Object.entries(errors)
      .filter(([, passed]) => !passed)
      .map(([requirement]) => requirement);

    return failedRequirements.length
      ? { passwordStrength: errors }
      : null;
  };
}

// 4. Confirm Password Validator
export function passwordMatchValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get('password')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword
      ? null
      : { passwordMismatch: true };
  };
}

// 5. Minimum Age Validator
export function minimumAgeValidator(minimumAge: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) {
      return null;
    }

    const birthDate = new Date(`${value}T00:00:00`);
    const today = new Date();

    if (Number.isNaN(birthDate.getTime()) || birthDate > today) {
      return { minimumAge: true };
    }

    let age = today.getFullYear() - birthDate.getFullYear();

    const birthdayNotReached =
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate());

    if (birthdayNotReached) {
      age--;
    }

    return age >= minimumAge ? null : { minimumAge: true };
  };
}

// 6. Username Validator
export function usernameValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');

    if (!value) {
      return null;
    }

    return /^[A-Za-z][A-Za-z0-9_]*$/.test(value)
      ? null
      : { invalidUsername: true };
  };
}

// 7. Duplicate Skill Validator
export function duplicateSkillsValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const skills = control.value as { skillName?: string }[];

    if (!Array.isArray(skills)) {
      return null;
    }

    const names = skills
      .map(skill => skill.skillName?.trim().toLowerCase())
      .filter((name): name is string => !!name);

    return new Set(names).size === names.length
      ? null
      : { duplicateSkills: true };
  };
}

// 8. Project FormGroup validator helper
export function projectGroupValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const githubUrl = String(control.get('githubUrl')?.value ?? '').trim();

    if (!githubUrl) {
      return null;
    }

    try {
      const url = new URL(githubUrl);
      return url.protocol === 'https:' &&
        (url.hostname === 'github.com' ||
          url.hostname === 'www.github.com')
        ? null
        : { invalidGithubUrl: true };
    } catch {
      return { invalidGithubUrl: true };
    }
  };
}
