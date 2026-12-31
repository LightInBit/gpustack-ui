import GpustackLogo from '@/assets/images/gpustack-logo.png';
import { useLogo } from '@/hooks/use-logo';
import React from 'react';

const LogoIcon: React.FC = () => {
  const { sidebarLogo } = useLogo();

  return (
    <img
      src={sidebarLogo}
      alt="Token Origin"
      className={
        sidebarLogo === GpustackLogo
          ? 'sider-brand-logo sider-brand-logo-full sider-brand-logo-padded'
          : 'sider-brand-logo sider-brand-logo-full'
      }
    />
  );
};

const SLogoIcon: React.FC = () => {
  const { miniLogo } = useLogo();

  return (
    <img
      src={miniLogo}
      alt="Token Origin"
      className="sider-brand-logo sider-brand-logo-mini"
    />
  );
};

export { LogoIcon, SLogoIcon };
