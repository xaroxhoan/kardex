import * as Global from '../global';
import { IoCopyOutline } from 'react-icons/io5';
import { Dict } from '../contants';
import { Tooltip } from 'antd';

const CloneBtn: React.FC<any> = (porps) => {
  return (
    <Tooltip title={Dict.CLONE}>
      <Global.IconBtnEdit {...porps}>
        <IoCopyOutline size={16} />
      </Global.IconBtnEdit>
    </Tooltip>
  );
};
export default CloneBtn;
