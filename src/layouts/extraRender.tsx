import PluginExtraField from '@/components/plugin-extra-fields';
import { documentationPaths } from '@/constants/documentation';
import { logout } from '@/pages/login/apis';
import { getGPUStackPlugin } from '@/plugins';
import { getDocumentationUrl } from '@/utils/documentation';
import { useModel } from '@@/plugin-model';
import { DropdownActions, IconFont } from '@gpustack/core-ui';
import { history, useIntl, useNavigate } from '@umijs/max';
import { Avatar, Divider } from 'antd';
import styled from 'styled-components';
import { DEFAULT_ENTER_PAGE } from '../config/settings';
import styles from './extra-render.module.less';

const IconWrapper = styled.button`
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--border-radius-lg);
  background-color: transparent;
  color: var(--ant-color-text-secondary);
  transition: background-color 0.2s;

  &:hover {
    background-color: var(--ant-control-item-bg-hover);
  }

  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: 2px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  height: 32px;
`;
const DropdownWrapper = styled.div`
  min-width: 160px;
  box-shadow: var(--ant-box-shadow-secondary);
  background-color: var(--ant-color-bg-elevated);
  border-radius: var(--ant-border-radius-lg);
  padding: var(--ant-padding-xs);

  html[data-theme='realDark'] & {
    border: 1px solid var(--color-border-overlay);

    .ant-dropdown-menu {
      border: none;
    }
  }

  .ant-dropdown-menu {
    padding: 0;
    box-shadow: none;
    background-color: transparent;
    border-radius: 0;
    a {
      color: var(--ant-color-text);
    }
  }
`;

// Rows that act (Log out) render as `as="button"`, so the resets below are here
// rather than inline: without them the row would inherit the UA button font,
// border and centred text. Same reason as `IconWrapper` — a `div` with an
// `onClick` is not reachable by keyboard, and Log out is exactly the thing a
// keyboard user needs to reach.
const CustomItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 32px;
  justify-content: flex-start;
  padding: 0 var(--ant-padding-xs);
  border: none;
  border-radius: var(--border-radius-base);
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--ant-color-primary);
    outline-offset: -2px;
  }

  &.user-info {
    cursor: default;
    justify-content: space-between;
    .user-name {
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      max-width: 100px;
    }
  }
  &:not(.user-info):hover {
    background-color: var(--ant-control-item-bg-hover);
  }
  background-color: var(--ant-color-bg-elevated);
`;

export const ExtraContent = ({
  isDarkTheme,
  assistantActionRef
}: {
  isDarkTheme?: boolean;
  assistantActionRef?: (element: HTMLSpanElement | null) => void;
}) => {
  const plugin = getGPUStackPlugin();
  const intl = useIntl();
  const initialInfo = useModel('@@initialState') || {
    initialState: undefined,
    loading: false,
    setInitialState: null
  };

  const { initialState } = initialInfo;

  const navigate = useNavigate();

  const loginPath = DEFAULT_ENTER_PAGE.login;

  const userGlyph = (
    <IconFont type="icon-user-filled" className="font-size-20" />
  );
  const avatarUrl = initialState?.currentUser?.avatar_url;
  const renderUserAvatar = () =>
    avatarUrl ? (
      <Avatar size={24} src={avatarUrl} icon={userGlyph} />
    ) : (
      userGlyph
    );

  const handleLogout = async () => {
    await logout();
    navigate(loginPath);
  };

  const userMenu = {
    items: [
      {
        key: 'settings',
        label: (
          <span className="flex flex-center">
            <IconFont type="icon-preferences" />
            <span className="m-l-8" style={{ marginLeft: 8 }}>
              {intl?.formatMessage?.({ id: 'common.preferences' })}
            </span>
          </span>
        ),
        onClick: () => {
          history.push('/preferences');
        }
      }
    ]
  };

  const userPopupRender = (originNode: React.ReactNode) => {
    return (
      <DropdownWrapper>
        <CustomItem className="user-info border-bottom">
          <span className="flex-center gap-8">
            {renderUserAvatar()}
            <span className="user-name">
              {initialState?.currentUser?.username}
            </span>
          </span>
        </CustomItem>
        <Divider style={{ marginBlock: 4 }} />
        {originNode}
        <Divider style={{ marginBlock: 4 }} />
        <CustomItem
          as="button"
          type="button"
          onClick={handleLogout}
          className="border-top"
        >
          <IconFont type="icon-logout" style={{ fontSize: 17 }} />
          <span>{intl?.formatMessage?.({ id: 'common.button.logout' })}</span>
        </CustomItem>
      </DropdownWrapper>
    );
  };

  return (
    <Wrapper className={styles.actions}>
      {assistantActionRef && (
        <span ref={assistantActionRef} className={styles.assistantActionSlot} />
      )}
      <PluginExtraField name="OrgSwitcher" isDarkTheme={isDarkTheme} />
      {/* Generic right-header slot, between the org picker and the settings
          gear. A plugin mounts whatever header-level control it owns here;
          the host neither knows nor cares what that is, and renders nothing
          when no plugin is registered. Distinct from `GlobalSettings`, which
          is admin-gated — this slot carries no visibility rule of its own, so
          what it hosts is free to be visible to every signed-in user. */}
      <PluginExtraField name="HeaderExtra" />
      <PluginExtraField
        name="GlobalDocs"
        documentationUrl={getDocumentationUrl(
          documentationPaths.home,
          intl.locale
        )}
      />
      {/* The host's Settings page, which a plugin extends through
          `AppPlugin.settings` rather than by owning the page. A plugin that
          still ships a `GlobalSettings` component -- the enterprise plugin
          before it moved its sections onto this page -- draws its own gear
          here, so the host draws one only when none does, never two. For
          platform administrators only, as the page is. */}
      {!plugin?.components?.GlobalSettings &&
        initialState?.currentUser?.is_admin && (
          <IconWrapper
            type="button"
            aria-label={intl.formatMessage({ id: 'common.button.settings' })}
            onClick={() => history.push('/settings')}
          >
            <IconFont type="icon-settings-02" className="font-size-16" />
          </IconWrapper>
        )}
      <PluginExtraField name="GlobalSettings" />
      <DropdownActions
        menu={{ ...userMenu }}
        popupRender={userPopupRender}
        trigger={['hover', 'click']}
      >
        <IconWrapper
          type="button"
          aria-label={
            initialState?.currentUser?.username ||
            intl.formatMessage({ id: 'menu.profile' })
          }
        >
          {renderUserAvatar()}
        </IconWrapper>
      </DropdownActions>
    </Wrapper>
  );
};
