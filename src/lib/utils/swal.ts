import Swal from 'sweetalert2';

// Modern ve güzel tema için custom config
const swalConfig = {
  customClass: {
    popup: 'rounded-2xl shadow-2xl',
    title: 'text-gray-900 font-bold',
    content: 'text-gray-600',
    confirmButton: 'bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors',
    cancelButton: 'bg-gray-300 hover:bg-gray-400 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors mr-2',
  },
  buttonsStyling: false,
};

// Success Alert
export const showSuccess = (title: string, text?: string) => {
  return Swal.fire({
    ...swalConfig,
    icon: 'success',
    title,
    text,
    confirmButtonText: 'Tamam',
    timer: 3000,
    timerProgressBar: true,
  });
};

// Error Alert
export const showError = (title: string, text?: string) => {
  return Swal.fire({
    ...swalConfig,
    icon: 'error',
    title,
    text,
    confirmButtonText: 'Tamam',
  });
};

// Warning Alert
export const showWarning = (title: string, text?: string) => {
  return Swal.fire({
    ...swalConfig,
    icon: 'warning',
    title,
    text,
    confirmButtonText: 'Tamam',
  });
};

// Info Alert
export const showInfo = (title: string, text?: string) => {
  return Swal.fire({
    ...swalConfig,
    icon: 'info',
    title,
    text,
    confirmButtonText: 'Tamam',
  });
};

// Confirmation Dialog
export const showConfirm = (title: string, text?: string, confirmText = 'Evet', cancelText = 'Hayır') => {
  return Swal.fire({
    ...swalConfig,
    icon: 'question',
    title,
    text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
  });
};

// Delete Confirmation
export const showDeleteConfirm = (itemName?: string) => {
  return Swal.fire({
    ...swalConfig,
    icon: 'warning',
    title: 'Silmek istediğinizden emin misiniz?',
    text: itemName ? `"${itemName}" kalıcı olarak silinecek.` : 'Bu işlem geri alınamaz.',
    showCancelButton: true,
    confirmButtonText: 'Evet, Sil',
    cancelButtonText: 'İptal',
    reverseButtons: true,
    customClass: {
      ...swalConfig.customClass,
      confirmButton: 'bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors',
    },
  });
};

// Loading Alert
export const showLoading = (title = 'Yükleniyor...', text?: string) => {
  return Swal.fire({
    ...swalConfig,
    title,
    text,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });
};

// Close Loading
export const closeLoading = () => {
  Swal.close();
};

// Toast Notification
export const showToast = (title: string, icon: 'success' | 'error' | 'warning' | 'info' = 'success') => {
  const Toast = Swal.mixin({
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    customClass: {
      popup: 'rounded-lg shadow-lg',
    },
    didOpen: (toast) => {
      toast.addEventListener('mouseenter', Swal.stopTimer);
      toast.addEventListener('mouseleave', Swal.resumeTimer);
    },
  });

  return Toast.fire({
    icon,
    title,
  });
};

// Input Dialog
export const showInput = (title: string, inputPlaceholder?: string, inputValue?: string) => {
  return Swal.fire({
    ...swalConfig,
    title,
    input: 'text',
    inputPlaceholder,
    inputValue,
    showCancelButton: true,
    confirmButtonText: 'Tamam',
    cancelButtonText: 'İptal',
    inputValidator: (value) => {
      if (!value) {
        return 'Bu alan boş bırakılamaz!';
      }
    },
  });
};
