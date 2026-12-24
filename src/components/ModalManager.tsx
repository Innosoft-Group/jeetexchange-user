import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { closeModal } from '@/store/slices/modalSlice';
import SignupModal from './SignupModal';
import WelcomeBannerModal from './WelcomeBannerModal';
import ForgotPasswordModal from './ForgotPasswordModal';
import ChangePasswordModal from './modals/ChangePasswordModal';

const ModalManager: React.FC = () => {
  const dispatch = useDispatch();
  const { activeModal } = useSelector((state: RootState) => state.modal);

  const handleClose = () => dispatch(closeModal());

  return (
    <>
      <SignupModal isOpen={activeModal === 'register'} onClose={handleClose} />
      <WelcomeBannerModal isOpen={activeModal === 'welcomeBanner'} onClose={handleClose} />
      <ForgotPasswordModal isOpen={activeModal === 'forgotPassword'} onClose={handleClose} />
      <ChangePasswordModal open={activeModal === 'changePassword'} onClose={handleClose} />
    </>
  );
};

export default ModalManager;
