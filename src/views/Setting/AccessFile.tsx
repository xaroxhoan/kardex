import React, { useEffect } from 'react';
import { Button } from 'antd';
import styled from 'styled-components';
import { Dict } from '../../contants';
import * as Global from '../../global';
import { useMemo, useState } from 'react';
import TeInput from '../../components/wrappers/Input/TeInput';
import { service } from '../../service/service';
import { useApiCallContext } from '../../contexts/ApiCallProvider';
import { useSelector } from 'react-redux';

const AccessFile: React.FC<any> = () => {
  const [accessFileUrl, setAccessFileUrl] = useState('');
  const openDialog = async () => {
    const file = await service('open-dialog', {});
    if (file?.path && file?.path !== '') {
      setAccessFileUrl(file.path);
    }
  };

  const { ipcRenderer } = useApiCallContext();
  const { theme, manager, height, width } = useSelector((s: any) => s.app);

  useEffect(() => {
    ipcRenderer.on('import-data', (state: any) => {});
  }, []);

  const runAccessFile = async () => {
    const res = await service('run-access', accessFileUrl);
  };

  const Input = useMemo(() => {
    const ltr: boolean = accessFileUrl !== '';
    return (
      <TeInput
        value={accessFileUrl.replace(/\\/g, '/')}
        placeholder="انتخاب فایل اکسس"
        ltr={ltr}
        disabled={true}
      />
    );
  }, [accessFileUrl]);
  return (
    <>
      <ChooseAccessFileContainer>
        {Input}

        {accessFileUrl === '' ? (
          <Button type="link" onClick={openDialog}>
            انتخاب فایل
          </Button>
        ) : (
          <Button type="link" danger onClick={() => setAccessFileUrl('')}>
            حذف فایل
          </Button>
        )}

        <Button
          type="primary"
          disabled={accessFileUrl === ''}
          onClick={runAccessFile}>
          بازیابی
        </Button>
      </ChooseAccessFileContainer>

      <Warning>
        هشدار: توجه داشته باشید بازیابی اطلاعات از فایل اکسس اطلاعات حال حاضر
        پایگاه داده را حذف می کند و این داده به هیچ عنوان قابل بازیابی نخواهد
        بود
      </Warning>
    </>
  );
};
const ChooseAccessFileContainer = styled.div`
  ${Global.FLEX_RCB};
  gap: 1rem;
`;

const Warning = styled.div`
  padding: 1rem;
  font-size: 0.8rem;
  font-weight: 500;
`;
export default AccessFile;
