const Prefix = ''

export const AppRoutes = {
  ROOT: `${Prefix}/`,
  PERMISSION_DENIED: `${Prefix}/permission-denied`,
  FORBIDDEN_ACCESS: `${Prefix}/forbidden-access`,

  PUBLIC: {
    AUTH: {
      LOGIN: `${Prefix}/login`,
      REGISTER: `${Prefix}/auth/register`,
      FORGOT_PASSWORD: `${Prefix}/auth/forgot-password`,
      RESET_PASSWORD: `${Prefix}/auth/reset-password`
    }
  },

  PRIVATE: {
    TRANG_CHU: `${Prefix}/trang-chu`,
    QUAN_LY_HE_THONG: {
      QUAN_LY_NGUOI_DUNG: `${Prefix}/quan-ly-he-thong/quan-ly-nguoi-dung`,
      QUAN_LY_BENH_NHAN: `${Prefix}/quan-ly-he-thong/quan-ly-benh-nhan`,
      QUAN_LY_TRUNG_TAM: `${Prefix}/quan-ly-he-thong/quan-ly-trung-tam`,
      QUAN_LY_PHAN_QUYEN: `${Prefix}/quan-ly-he-thong/quan-ly-phan-quyen`,
      QUAN_LY_BAC_SI: `${Prefix}/quan-ly-he-thong/quan-ly-bac-si`
    },

    QUAN_LY_DANH_MUC: {
      QUAN_LY_DANH_MUC_DANH_GIA: `${Prefix}/quan-ly-danh-muc/quan-ly-danh-muc-danh-gia`,
      QUAN_LY_DANH_MUC_HUAN_LUYEN: `${Prefix}/quan-ly-danh-muc/quan-ly-danh-muc-huan-luyen`
    },

    QUAN_LY_HO_SO_Y_TE: {
      HO_SO_BENH_AN: `${Prefix}/quan-ly-ho-so-y-te/ho-so-benh-an`
    },

    QUAN_LY_LICH_KHAM: {
      LICH_KHAM_THEO_BAC_SI: `${Prefix}/quan-ly-lich-kham/lich-kham-theo-bac-si`,
      DAT_KHAM_CHO_NGUOI_BENH: `${Prefix}/quan-ly-lich-kham/dat-kham-cho-nguoi-benh`
    },

    QUAN_LY_BAO_CAO: {
      BAO_CAO_CHI_PHI: `${Prefix}/quan-ly-bao-cao/bao-cao-chi-phi`
    }
  }
}
