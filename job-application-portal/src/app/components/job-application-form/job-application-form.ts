
import { Component, DestroyRef, inject } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ApplicationService } from '../../services/application';
import {
  nameValidator,
  emailDomainValidator,
  passwordStrengthValidator,
  passwordMatchValidator,
  minimumAgeValidator,
  usernameValidator,
  duplicateSkillsValidator,
  projectGroupValidator
} from '../../validators/custom-validators';

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './job-application-form.html',
  styleUrl: './job-application-form.css'
})
export class JobApplicationForm {
  private fb = inject(FormBuilder);
  private applicationService = inject(ApplicationService);
  private destroyRef = inject(DestroyRef);

  successMessage = '';

  readonly currentYear = new Date().getFullYear();
  readonly today = this.getToday();

  readonly qualifications = [
    'B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'
  ];

  readonly jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  readonly proficiencyLevels = [
    'Beginner', 'Intermediate', 'Advanced'
  ];

  readonly noticePeriods = [
    'Immediate', '15 Days', '30 Days', '60 Days', '90 Days'
  ];

  applicationForm: FormGroup = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [
        Validators.required,
        Validators.minLength(3),
        nameValidator()
      ]],
      email: ['', [
        Validators.required,
        Validators.email,
        emailDomainValidator()
      ]],
      phoneNumber: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/),
        Validators.minLength(10),
        Validators.maxLength(10)
      ]],
      dateOfBirth: ['', [
        Validators.required,
        minimumAgeValidator(18)
      ]],
      gender: ['', Validators.required],
      address: ['', [
        Validators.required,
        Validators.minLength(10)
      ]],
      city: ['', Validators.required],
      pinCode: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{6}$/),
        Validators.minLength(6),
        Validators.maxLength(6)
      ]]
    }),

    educationalInformation: this.fb.group({
      qualification: ['', Validators.required],
      specialization: ['', Validators.required],
      collegeName: ['', Validators.required],
      graduationYear: [null, [
        Validators.required,
        Validators.min(1950),
        Validators.max(this.currentYear)
      ]],
      percentage: [null, [
        Validators.required,
        Validators.min(0),
        Validators.max(100)
      ]]
    }),

    professionalInformation: this.fb.group({
      jobRole: ['', Validators.required],
      experienceType: ['Fresher', Validators.required],
      yearsOfExperience: [null],
      previousCompany: [''],
      expectedSalary: [null, [
        Validators.required,
        Validators.min(15000)
      ]],
      preferredLocation: ['', Validators.required],
      noticePeriod: ['']
    }),

    skills: this.fb.array(
      [this.createSkill()],
      { validators: duplicateSkillsValidator() }
    ),

    projects: this.fb.array([
      this.createProject()
    ]),

    accountInformation: this.fb.group({
      username: ['', [
        Validators.required,
        Validators.minLength(5),
        usernameValidator()
      ]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        passwordStrengthValidator()
      ]],
      confirmPassword: ['', Validators.required],
      termsAccepted: [false, Validators.requiredTrue]
    }, {
      validators: passwordMatchValidator()
    })
  });

  constructor() {
    this.applicationForm.get('professionalInformation.experienceType')
      ?.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(type => this.updateExperienceValidators(type));

    this.updateExperienceValidators(
      this.professionalInformation.get('experienceType')?.value
    );
  }

  private getToday(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  get isExperienced(): boolean {
    return this.professionalInformation.get('experienceType')?.value === 'Experienced';
  }

  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiencyLevel: ['', Validators.required]
    });
  }

  createProject(): FormGroup {
    return this.fb.group({
      projectTitle: ['', Validators.required],
      technologiesUsed: ['', Validators.required],
      projectDescription: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],
      githubUrl: ['']
    }, {
      validators: projectGroupValidator()
    });
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  addProject(): void {
    this.projects.push(this.createProject());
  }

  removeProject(index: number): void {
    if (this.projects.length > 1) {
      this.projects.removeAt(index);
    }
  }

  private updateExperienceValidators(type: string): void {
    const years = this.professionalInformation.get('yearsOfExperience');
    const company = this.professionalInformation.get('previousCompany');
    const notice = this.professionalInformation.get('noticePeriod');

    if (type === 'Experienced') {
      years?.setValidators([
        Validators.required,
        Validators.min(0.01)
      ]);

      company?.setValidators([
        Validators.required,
        Validators.minLength(2)
      ]);

      notice?.setValidators(Validators.required);
    } else {
      years?.clearValidators();
      company?.clearValidators();
      notice?.clearValidators();

      years?.setValue(null);
      company?.setValue('');
      notice?.setValue('');
    }

    years?.updateValueAndValidity();
    company?.updateValueAndValidity();
    notice?.updateValueAndValidity();
  }

  isInvalid(control: AbstractControl | null): boolean {
    return !!control &&
      control.invalid &&
      (control.touched || control.dirty);
  }

  isValid(control: AbstractControl | null): boolean {
    return !!control &&
      control.valid &&
      (control.touched || control.dirty);
  }

  submitApplication(): void {
    this.successMessage = '';

    if (this.applicationForm.invalid) {
      this.applicationForm.markAllAsTouched();
      return;
    }

    const applicationData = this.applicationForm.getRawValue();

    this.applicationService.addApplication(applicationData);

    this.skills.clear();
    this.projects.clear();

    this.applicationForm.reset({
      personalInformation: {
        fullName: '',
        email: '',
        phoneNumber: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        city: '',
        pinCode: ''
      },
      educationalInformation: {
        qualification: '',
        specialization: '',
        collegeName: '',
        graduationYear: null,
        percentage: null
      },
      professionalInformation: {
        jobRole: '',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: null,
        preferredLocation: '',
        noticePeriod: ''
      },
      accountInformation: {
        username: '',
        password: '',
        confirmPassword: '',
        termsAccepted: false
      }
    });

    this.skills.push(this.createSkill());
    this.projects.push(this.createProject());

    this.successMessage =
      'Your job application has been submitted successfully!';
  }

  loadSampleApplication(): void {
    this.applicationForm.setValue({
      personalInformation: {
        fullName: 'John Smith',
        email: 'john@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '1998-05-15',
        gender: 'Male',
        address: '123 Main Street, Vijayawada',
        city: 'Vijayawada',
        pinCode: '520001'
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        collegeName: 'ABC Engineering College',
        graduationYear: this.currentYear,
        percentage: 85
      },
      professionalInformation: {
        jobRole: 'Frontend Developer',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: 25000,
        preferredLocation: 'Hyderabad',
        noticePeriod: ''
      },
      skills: [{
        skillName: 'Angular',
        proficiencyLevel: 'Intermediate'
      }],
      projects: [{
        projectTitle: 'Portfolio Website',
        technologiesUsed: 'Angular, Bootstrap, TypeScript',
        projectDescription:
          'Developed a responsive portfolio website to showcase projects and technical skills.',
        githubUrl: 'https://github.com/example/portfolio'
      }],
      accountInformation: {
        username: 'john123',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        termsAccepted: true
      }
    });

    this.successMessage = '';
  }

  patchPersonalInformation(): void {
    this.personalInformation.patchValue({
      city: 'Hyderabad',
      pinCode: '500001'
    });
  }

  resetApplication(): void {
    this.skills.clear();
    this.projects.clear();

    this.applicationForm.reset({
      personalInformation: {
        fullName: '',
        email: '',
        phoneNumber: '',
        dateOfBirth: '',
        gender: '',
        address: '',
        city: '',
        pinCode: ''
      },
      educationalInformation: {
        qualification: '',
        specialization: '',
        collegeName: '',
        graduationYear: null,
        percentage: null
      },
      professionalInformation: {
        jobRole: '',
        experienceType: 'Fresher',
        yearsOfExperience: null,
        previousCompany: '',
        expectedSalary: null,
        preferredLocation: '',
        noticePeriod: ''
      },
      accountInformation: {
        username: '',
        password: '',
        confirmPassword: '',
        termsAccepted: false
      }
    });

    this.skills.push(this.createSkill());
    this.projects.push(this.createProject());

    this.successMessage = '';
  }

  getApplicationRawValue(): void {
    console.log('Complete form values:', this.applicationForm.getRawValue());
  }
}
