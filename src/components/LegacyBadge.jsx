import { Component } from 'react';

// Class component (required by the checklist): a small badge such as "BSIT · 2nd Year".
class LegacyBadge extends Component {
  render() {
    const { label, tone } = this.props;
    const style = {
      display: 'inline-block',
      padding: '0.15rem 0.7rem',
      borderRadius: '999px',
      border: '2px solid var(--apc-gold)',
      background: tone === 'solid' ? 'var(--apc-gold)' : 'transparent',
      color: tone === 'solid' ? '#12294a' : 'var(--text)',
      fontSize: '0.85rem',
      fontWeight: 700,
    };
    return <span style={style}>{label}</span>;
  }
}

LegacyBadge.defaultProps = { tone: 'outline' };

export default LegacyBadge;
