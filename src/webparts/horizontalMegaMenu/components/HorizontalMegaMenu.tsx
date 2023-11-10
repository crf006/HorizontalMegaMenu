import * as React from 'react';
import { IHorizontalMegaMenuProps } from './IHorizontalMegaMenuProps';
import MegaMenu from './MegaMenu';
export default class HorizontalMegaMenu extends React.Component<IHorizontalMegaMenuProps, {}> {
  public render(): React.ReactElement<IHorizontalMegaMenuProps> {
    return (
      <MegaMenu/>
    );
  }
}
