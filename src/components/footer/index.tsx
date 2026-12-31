import { useIntl } from '@umijs/max';
import { Flex, Typography } from 'antd';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token, css }) => ({
  footer: css`
    padding: 20px 0;
    font-size: var(--font-size-base);
    color: ${token.colorTextTertiary};
  `
}));

const Footer: React.FC = () => {
  const intl = useIntl();
  const { styles } = useStyles();

  return (
    <Flex
      component="footer"
      className={styles.footer}
      align="center"
      justify="center"
      gap={4}
    >
      <span>&copy; {new Date().getFullYear()}</span>
      <Typography.Link
        href="https://gpustack.ai"
        target="_blank"
        rel="noopener noreferrer"
      >
        {intl.formatMessage({ id: 'settings.company' })}
      </Typography.Link>
    </Flex>
  );
};

export default Footer;
