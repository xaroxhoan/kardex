import { useMemo } from 'react';
import {
  FcBusinessman,
  FcCamcorderPro,
  FcClapperboard,
  FcHeatMap,
  FcOrganization,
  FcTimeline,
  FcTreeStructure,
  FcAssistant,
} from 'react-icons/fc';
import { RiBuildingLine } from 'react-icons/ri';
import { Link, Outlet, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import * as Global from '../../global';
import {
  IoBarcodeOutline,
  IoFilmOutline,
  IoGridOutline,
  IoLocationOutline,
  IoPeopleCircleOutline,
  IoPersonOutline,
} from 'react-icons/io5';
import { GiVideoCamera } from 'react-icons/gi';
import { BsCamera2 } from 'react-icons/bs';

const Info = () => {
  const location = useLocation();

  const SidebarItems = useMemo(
    () =>
      [
        {
          id: 'units',
          path: '/panel/info/units',
          icon: <RiBuildingLine size={18} />,
          name: 'واحدها',
        },
        {
          id: 'users',
          path: '/panel/info/users',
          icon: <IoPersonOutline size={18} />,
          name: 'کاربران',
        },
        {
          id: 'roles',
          path: '/panel/info/roles',
          icon: <IoPeopleCircleOutline size={18} />,
          name: 'سمت ها',
        },
        {
          id: 'companies',
          path: '/panel/info/companies',
          icon: <IoBarcodeOutline size={18} />,
          name: 'شرکت سازنده تجهیزات',
        },
        {
          id: 'categories',
          path: '/panel/info/categories',
          icon: <IoGridOutline size={18} />,
          name: 'دسته بندی تجهیزات',
        },
        {
          id: 'programs',
          path: '/panel/info/programs',
          icon: <IoFilmOutline size={18} />,
          name: 'برنامه ها',
        },
        {
          id: 'places',
          path: '/panel/info/places',
          icon: <IoLocationOutline size={18} />,
          name: 'مکان',
        },
        {
          id: 'equipments',
          path: '/panel/info/equipments',
          icon: <BsCamera2 size={18} />,
          name: 'تجهیزات',
        },
      ].map((x) => {
        const { id, path, icon, name } = x;
        const isActive = `${location?.pathname?.includes(path)}`;
        return (
          <CustomLink to={path} key={id}>
            <SidebarItem active={isActive}>
              <Icon>{icon}</Icon>
              {name}
            </SidebarItem>
          </CustomLink>
        );
      }),
    [location]
  );

  return (
    <Containre>
      <Sidebar>{SidebarItems}</Sidebar>

      <Content>
        <Outlet />
      </Content>
    </Containre>
  );
};
const Containre = styled.div`
  ${Global.FLEX_RCB};
  height: calc(100vh - 5rem);
`;

const Sidebar = styled.div`
  min-width: 11rem;
  width: 11rem;
  height: calc(100vh - 5rem);
  border-left: 1px solid var(--cart-border-color);
`;

const CustomLink = styled(Link)`
  text-decoration: none;
`;

const SidebarItem = styled.div<any>`
  ${Global.FLEX_RCS};
  direction: rtl;
  gap: 0.5rem;
  width: 100%;
  font-size: 0.8rem;
  height: 2.5rem;
  padding: 0 0.75rem;
  border-bottom: 1px solid var(--cart-border-color);
  color: var(--text-color);
  background-color: ${({ active }) =>
    active === 'true' ? 'var(--bkg-color-tint)' : 'transparent'};

  font-weight: ${({ active }) => (active === 'true' ? 600 : 500)};

  /* &:hover {
    background-color: ${({ active }) =>
    active === 'true' ? '#e0e0e0' : '#eee'};
  } */
`;

const Icon = styled.div`
  ${Global.FLEX_CCC};
  height: 1.25rem;
`;

const Content = styled.div`
  flex: 1;
`;
export default Info;
