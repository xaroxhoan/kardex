import * as Global from '../global';
import { LuClipboardEdit } from 'react-icons/lu';
import { Dict } from '../contants';
import { Tooltip } from 'antd';

const EditBtn: React.FC<any> = (porps) => {
  return (
    <Tooltip title={Dict.EDIT}>
      <Global.IconBtnEdit {...porps}>
        <LuClipboardEdit size={16} />
      </Global.IconBtnEdit>
    </Tooltip>
  );
};
export default EditBtn;
