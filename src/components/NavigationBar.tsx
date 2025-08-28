import styled, { css } from 'styled-components';
import * as Global from '../global';
import {
  IoDocumentTextOutline,
  IoFileTrayStacked,
  IoHome,
  IoHomeOutline,
  IoLayers,
  IoPersonCircleOutline,
  IoPowerOutline,
  IoSettingsOutline,
} from 'react-icons/io5';
import { Link, useLocation, useParams } from 'react-router-dom';
import { Tooltip } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { setLogout } from '../store/auth';
import { BiSolidDashboard } from 'react-icons/bi';
import { useEffect, useMemo } from 'react';
import ChangePassword from './ChangePassword';

const NavigationBar = () => {
  const { pathname, ...rest } = useLocation();
  const { user } = useSelector((s: any) => s?.auth);
  const dispatch = useDispatch();

  const logout = () => dispatch(setLogout());

  const disable = (e: Event) => {
    if (create_offish) {
      e.preventDefault();
    }
  };

  const create_offish = useMemo(
    () => pathname.includes('/panel/offish/'),
    [pathname]
  );

  return (
    <Container>
      <InfoContainer>
        <IoPersonCircleOutline size={36} />
        <div className="content">
          <Tooltip title={user?.fullName} placement="bottomRight">
            <div className="name">{user?.fullName}</div>
          </Tooltip>

          <div className="role">{user?.role?.name || ''}</div>
        </div>
      </InfoContainer>

      <ChangePassword />

      <Global.Spacer />

      <Tooltip title="خانه">
        <Btn
          to="/panel/dashboard"
          $active={pathname.includes('dashboard')}
          onClick={disable}>
          <BiSolidDashboard size={24} />
        </Btn>
      </Tooltip>

      <Tooltip title="لیست آفیش">
        <Btn to="/panel" $active={pathname === '/panel'} onClick={disable}>
          <IoFileTrayStacked size={24} />
        </Btn>
      </Tooltip>

      {/* <Tooltip title="ثبت آفیش جدید">
        <Btn to="/panel/offish/new" $active={pathname.includes('offish')}>
          <IoDocumentTextOutline size={24} />
        </Btn>
      </Tooltip> */}

      <Tooltip title="اطلاعات پایه">
        <Btn
          to="/panel/info"
          $active={pathname.includes('info')}
          onClick={disable}>
          <IoLayers size={24} />
        </Btn>
      </Tooltip>

      {/* 
      <Tooltip title="آمار و گزارش">
        <Btn to="/panel/reports" $active={pathname.includes('reports')}>
          <IoPieChartOutline size={24} />
        </Btn>
      </Tooltip> 
      */}

      <Tooltip title="تنظیمات">
        <Btn
          to="/panel/settings"
          $active={pathname.includes('settings')}
          onClick={disable}>
          <IoSettingsOutline size={24} />
        </Btn>
      </Tooltip>

      <Tooltip title="خروج">
        <LogoutBtn onClick={logout}>
          <IoPowerOutline size={24} />
        </LogoutBtn>
      </Tooltip>
    </Container>
  );
};

const Container = styled.div`
  ${Global.FLEX_RCE};
  gap: 0.5rem;
  direction: rtl !important;
  width: 100%;
  padding: 0.5rem;
  border-top: 1px solid var(--cart-border-color);
  border-bottom: 1px solid var(--cart-border-color);
`;

const InfoContainer = styled.div`
  ${Global.FLEX_RCS};
  padding: 0 0.5rem;
  color: var(--text-color-tint);
  gap: 0.5rem;
  width: 10.5rem;

  .name {
    font-size: 0.75rem;
    font-weight: 600;
    width: 108px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .role {
    font-size: 0.625rem;
    font-weight: 500;
  }
`;

const BTN = css`
  ${Global.FLEX_CCC};
  border: none;
  outline: none;
  background-color: transparent;
  padding: 0.25rem;
  cursor: pointer;
  border-radius: 0.5rem;
  transition: all 0.15s linear;
  color: var(--text-color-tint);

  &:hover {
    color: var(--text-color);
  }
`;

const Btn = styled(Link)<any>`
  ${BTN};
  border: 2px solid
    ${({ $active }) => ($active ? 'var(--text-color-tint)' : 'transparent')};
`;

const LogoutBtn = styled(Link)<any>`
  ${BTN};
  border: 2px solid
    ${({ $active }) => ($active ? 'var(--text-color-tint)' : 'transparent')};
`;
export default NavigationBar;
