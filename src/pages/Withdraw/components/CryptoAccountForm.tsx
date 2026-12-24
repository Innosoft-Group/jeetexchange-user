import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'react-toastify';
import { Button } from '@/components/ui/button';
import { Icons } from '@/utils/Icons';
import { useUploadFileMutation } from '@/store/api/accountApi';
import { useAddCryptoAccountMutation } from '@/store/api/withdrawApi';
import { CryptoNetwork } from '@/types/withdraw';
import { cryptoAccountSchema, CryptoAccountFormValues } from '@/utils/validations';
import CryptoNetworkSelect from '../CryptoNetworkSelector';

const CryptoAccountForm = ({ onClose }: { onClose: () => void }) => {
  const [selectedNetwork, setSelectedNetwork] = useState<CryptoNetwork | null>(null);
  const [networkError, setNetworkError] = useState('');
  const [fileName, setFileName] = useState('');
  const [uploadFile, { isLoading: isUploading }] = useUploadFileMutation();
  const [addCryptoAccount, { isLoading }] = useAddCryptoAccountMutation();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CryptoAccountFormValues>({
    resolver: zodResolver(cryptoAccountSchema),
    defaultValues: { walletAddress: '', qrImage: '' },
  });

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a valid image (JPG, JPEG, PNG, WEBP)');
      e.target.value = '';
      setFileName('');
      return;
    }

    try {
      const res = await uploadFile(file).unwrap();
      setValue('qrImage', res.url);
      setFileName(file.name);
    } catch (err) {
      toast.error('Upload failed, please try again.');
      e.target.value = '';
      setFileName('');
    }
  };

  const onSubmit = async (data: CryptoAccountFormValues) => {
    if (!selectedNetwork) {
      setNetworkError('Please select a network');
      return;
    }

    try {
      await addCryptoAccount({
        walletAddress: data.walletAddress,
        qrImage: data.qrImage ?? '',
        networkId: Number(selectedNetwork.id),
      }).unwrap();

      toast.success('Crypto wallet added successfully');
      onClose();
    } catch (error: any) {
      toast.error(error?.data?.message || 'Failed to add crypto wallet');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <CryptoNetworkSelect
          compact
          value={selectedNetwork}
          onChange={(network) => {
            setSelectedNetwork(network);
            setNetworkError('');
          }}
        />
        {networkError && <p className="text-xs text-red-500">{networkError}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm text-black dark:text-white">
          Wallet Address <span className="text-red-500">*</span>
        </label>
        <Controller
          name="walletAddress"
          control={control}
          render={({ field }) => (
            <input
              {...field}
              placeholder="Enter wallet address"
              className="w-full px-3 py-2 rounded-[4px] border border-[#fec733] dark:border-[#808080] bg-white dark:bg-transparent text-[12px] text-black dark:text-white outline-none"
            />
          )}
        />
        {errors.walletAddress && (
          <p className="text-xs text-red-500">{errors.walletAddress.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm text-black dark:text-white">
          Upload QR Code <span className="text-red-500">*</span>
        </label>
        <label className="w-full cursor-pointer border border-[#fec733] dark:border-[#808080] text-sm rounded-lg px-4 py-2.5 bg-white dark:bg-transparent flex justify-between items-center text-black dark:text-white">
          <span className="line-clamp-1">{fileName || 'Choose File'}</span>
          <input type="file" onChange={handleFileSelect} className="hidden" accept="image/*" />
          {fileName && (
            <button
              type="button"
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
        {errors.qrImage && <p className="text-xs text-red-500">{errors.qrImage.message}</p>}
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <Button
          onClick={onClose}
          type="button"
          className="!rounded-full border border-[#fec733] !bg-transparent text-black dark:text-white hover:!bg-black/5 dark:hover:!bg-white/10"
        >
          Close
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || isLoading || isUploading}
          className="!rounded-full text-white"
          style={{
            background: 'linear-gradient(180deg, #fec733, #253926)',
            border: '1px solid #fec733',
          }}
        >
          {isLoading ? 'Saving...' : 'Save'}
        </Button>
      </div>
    </form>
  );
};

export default CryptoAccountForm;
