import { showToastMessage } from '@/helpers';
import { cn } from '@/utils';
import { Icons } from '@/utils/Icons';
import { Loader2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { useForm, Controller } from 'react-hook-form';
import CryptoNetworkSelect from './CryptoNetworkSelector';
import { Button } from '@/components/ui/button';
import { useUploadFileMutation } from '@/store/api/accountApi';
import { useAddCryptoAccountMutation } from '@/store/api/withdrawApi';
import { CryptoNetwork } from '@/types/withdraw';
import { useLockBodyScroll } from '@/hooks';

export interface CryptoWalletFormType {
  walletAddress: string;
  qrImage: string;
}

interface CryptoWalletModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CryptoWalletModal({ open, onClose }: CryptoWalletModalProps) {
  useLockBodyScroll(open);

  const [fileName, setFileName] = useState('');
  const [uploadFile, { isLoading }] = useUploadFileMutation();
  const [addCryptoAccount, { isLoading: adding }] = useAddCryptoAccountMutation();
  const [selectedWallet, setSelectedWallet] = useState<CryptoNetwork | null>(null);
  const {
    handleSubmit,
    control,
    setValue,
    reset,
    register,
    formState: { errors },
  } = useForm<CryptoWalletFormType>({
    defaultValues: {
      walletAddress: '',
      qrImage: '',
    },
  });

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];

    if (!validTypes.includes(file.type)) {
      showToastMessage('success', 'Please upload a valid image (JPG, JPEG, PNG, WEBP)');
      e.target.value = '';
      setFileName('');
      return;
    }

    try {
      const res = await uploadFile(file).unwrap();
      showToastMessage('success', 'Uploaded Successfully!');
      setValue('qrImage', res.url);
      setFileName(file.name);
    } catch (err) {
      showToastMessage('error', 'Upload failed, please try again.');
      e.target.value = '';
      setFileName('');
    }
  };

  const handleAddCryptoAccount = async (data: any) => {
    const toastId = { id: 'add-crypto' };
    try {
      const res = await addCryptoAccount({
        walletAddress: data.walletAddress,
        qrImage: data.qrImage,
        networkId: Number(selectedWallet?.id),
      }).unwrap();
      showToastMessage('success', 'Wallet added successfully');
    } catch (error: any) {
      showToastMessage('error', error?.data?.message || 'Failed to add wallet');
      console.error('Add Crypto Wallet Error:', error);
    } finally {
      onClose();
    }
  };

  useEffect(() => {
    if (!open) {
      reset({ walletAddress: '', qrImage: '' });
      setFileName('');
    }
  }, [open, reset]);

  if (!open) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[9999]">
      <div className="bg-modal-bg w-[95%] max-w-xl rounded-xl shadow-xl animate-fadeIn">
        {/* Header */}
        <div className="flex justify-between items-center p-4 bg-btn-gradient rounded-t-xl">
          <h2 className="text-xl font-semibold text-dw-text">Add Account</h2>

          <button onClick={onClose} className="text-dw-text hover:text-black text-xl">
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleAddCryptoAccount)}>
          <div className="bg-primary-light/10 px-4 py-5 space-y-6">
            {/* WALLET ADDRESS */}
            {/* FILE UPLOAD */}
            <div className="space-y-2">
              <p className="font-medium text-dw-text text-sm xs:text-base">
                Upload your crypto wallet QR code (Optional)
              </p>

              <label
                className={cn(
                  'w-full cursor-pointer border border-primary-light text-sm line-clamp-1 rounded-lg px-4 py-2.5 bg-white flex justify-between items-center',
                  fileName ? 'border-none bg-reports-accountTab' : ''
                )}
              >
                <div className="inline-flex items-center gap-x-2">
                  {fileName && <img src="/images/file-upload.svg" alt="" />}
                  <div className="text-black">
                    {fileName ? (
                      <span className="line-clamp-1">{fileName}</span>
                    ) : (
                      <span className="font-medium text-gray-800 rounded py-1 px-2 bg-gray-300 hover:bg-gray-400 transition">
                        Choose File
                      </span>
                    )}
                  </div>
                </div>

                <input
                  type="file"
                  {...register('qrImage')}
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {fileName && (
                  <button
                    onClick={() => {
                      setFileName('');
                      setValue('qrImage', '');
                    }}
                    className="text-red-500"
                  >
                    <Icons.trash className="h-4 w-4" />
                  </button>
                )}
              </label>

              {errors.qrImage && 'message' in errors.qrImage && (
                <p className="text-xs text-red-600">{errors.qrImage.message as string}</p>
              )}
            </div>
            <CryptoNetworkSelect value={selectedWallet} onChange={setSelectedWallet} />
            <div>
              <label className="text-base font-medium text-dw-text">Wallet Address</label>

              <Controller
                name="walletAddress"
                control={control}
                rules={{ required: 'Wallet address is required' }}
                render={({ field }) => (
                  <input
                    {...field}
                    placeholder="Enter wallet address"
                    className="
                      w-full mt-2 p-2.5 rounded-lg 
                      border text-black border-primary-light 
                      bg-white outline-none
                    "
                  />
                )}
              />

              {errors.walletAddress && (
                <p className="text-red-500 text-xs mt-1">{errors.walletAddress.message}</p>
              )}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="flex justify-end gap-3 p-4">
            <Button
              type="button"
              variant="destructive"
              disabled={adding || isLoading}
              onClick={onClose}
              className="
                border border-primary text-primary px-5 py-2 rounded-lg
                hover:bg-primary-light/10 transition
              "
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={adding || isLoading}
              className="
                bg-btn-gradient2 text-white px-5 py-2 rounded-lg
                hover:bg-primary-dark transition
              "
            >
              {adding ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Submit'}
            </Button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
