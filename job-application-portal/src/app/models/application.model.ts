
export interface PersonalInformation {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  pinCode: string;
}

export interface EducationalInformation {
  qualification: string;
  specialization: string;
  collegeName: string;
  graduationYear: number | null;
  percentage: number | null;
}

export interface ProfessionalInformation {
  jobRole: string;
  experienceType: string;
  yearsOfExperience: number | null;
  previousCompany: string;
  expectedSalary: number | null;
  preferredLocation: string;
  noticePeriod: string;
}

export interface AccountInformation {
  username: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
}

export interface TechnicalSkill {
  skillName: string;
  proficiencyLevel: string;
}

export interface ProjectDetails {
  projectTitle: string;
  technologiesUsed: string;
  projectDescription: string;
  githubUrl: string;
}

export interface ApplicationFormData {
  personalInformation: PersonalInformation;
  educationalInformation: EducationalInformation;
  professionalInformation: ProfessionalInformation;
  accountInformation: AccountInformation;
  skills: TechnicalSkill[];
  projects: ProjectDetails[];
}

export type StoredApplication = Omit<ApplicationFormData, 'accountInformation'> & {
  id: string;
  accountInformation: {
    username: string;
    termsAccepted: boolean;
  };
  submittedAt: string;
}
