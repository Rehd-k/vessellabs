'use client';

import { Component, type ReactNode } from 'react';
import { YachtPlaceholder } from './YachtPlaceholder';
import type { SailTargets } from './SailAnimation';
import type { SceneMode } from './sceneTheme';

type Props = {
  children: ReactNode;
  detail?: 'high' | 'low';
  mode?: SceneMode;
  sailTargetsRef?: React.MutableRefObject<SailTargets>;
};

type State = { hasError: boolean };

/**
 * If the GLB fails to load, fall back to the procedural placeholder
 * instead of blanking the hero.
 */
export class YachtErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[YachtModel] falling back to placeholder:', error.message);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <YachtPlaceholder
          detail={this.props.detail}
          mode={this.props.mode}
          sailTargetsRef={this.props.sailTargetsRef}
        />
      );
    }
    return this.props.children;
  }
}
