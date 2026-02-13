export const Endpoint = {
  AUTH: {
    LOGIN: '/auth/login'
  },

  USER: {
    GET_PROFILE: '/user/profile',
    GET_LIST_USERS: '/user/get-list',
    GET_USER_BYID: '/user/get-by-id/:id',
    CREATE_USER: '/user/create',
    UPDATE_USER: '/user/update/:id',
    DELETE_USER: '/user/delete/:id'
  },

  CENTER: {
    GET_LIST_CENTERS: '/center/get-list',
    CREATE_CENTER: '/center/create',
    GET_CENTER_DETAIL: '/center/get-detail/:id',
    UPDATE_CENTER: '/center/update/:id',
    DELETE_CENTER: '/center/delete/:id'
  },

  PERMISSION: {
    GET_PERMISSION_BY_USER: '/permission/functions'
  },

  ROLE: {
    GET_ROLE_USER: '/role/:userId',
    ASSIGN_ROLE_TO_USER: '/role/assign'
  },

  PATIENT: {
    GET_LIST_PATIENTS: '/patient/get-list',
    CREATE_PATIENT: '/patient/create',
    GET_LIST_BY_CENTER: '/patient/by-center/:id',
    GET_DETAIL_PATIENT_BY_ID: '/patient/detail/:id',
    UPDATE_PATIENT_BY_ID: '/patient/update/:id',
    DELETE_PATIENT: '/patient/delete/:id'
  },

  SURVEY: {
    GET_LIST: '/survey'
  },

  PATIENT_DOCUMENT: {
    GET_DOCUMENT_BY_PATIENT: '/patient-document/by-patient',
    CREATE_PATIENT_DOCUMENT: '/patient-document/upload-multiple',
    GET_PATIENT_WITH_DOCUMENTS: '/patient-document/patients-with-documents',
    ADD_FILE_TO_BATCH: '/patient-document/add-files-to-batch/:id',
    DELETE_FILE: '/patient-document/delete-file/:id'
  },

  DOCTOR: {
    GET_LIST: '/doctor/get-list',
    GET_ALL: '/doctor/get-all',
    CREATE_DOCTOR: '/doctor/create',
    GET_DOCTORS_BY_CENTER: '/doctor/get-by-center',
    UPDATE_DOCTOR: '/doctor/update/:id',
    GET_DETAIL_DOCTOR: '/doctor/detail/:id',
    DELETE_DOCTOR: '/doctor/delete/:id'
  },

  DOCTOR_WORKINGTIME: {
    GET_LIST_SCHEDULE: '/doctor-workingtime/list-schedule',
    REGISTER_SCHEDULE: '/doctor-workingtime/register-schedule'
  },

  APPOINTMENT: {
    APPOINTMENT_BOOKING: '/appointment/booking',
    APPOINTMENT_SLOT: {
      GET_SLOT_BY_MONTH: '/appointment/slots/by-month',
      GET_DETAIL_SLOT: 'appointment/slot/detail',
      GET_APPOINTMENT_SLOT: '/appointment/slots'
    }
  },

  ASSESSMENT: {
    GET_SUBCATEGORIES: '/assessment/categories/:categoryId/subcategories',
    GET_CATEGORIES: '/assessment/get-categories',
    CREATE_CATEGORY: '/assessment/create-categories',
    CREATE_SUBCATEGORY: '/assessment/create-subcategories'
  },

  TRAINING: {
    GET_LIST: '/training/get-list',
    CREATE: '/training/create',
    GET_BY_ID: '/training/get-by-id/:id',
    UPDATE: '/training/update/:id',
    DELETE: '/training/delete/:id'
  }
}
