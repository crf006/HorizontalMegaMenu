import * as React from 'react';
import { IHorizontalMegaMenuProps } from './IHorizontalMegaMenuProps';

import { SPComponentLoader } from '@microsoft/sp-loader';
import HorizontalBar from './HorizontalBar';
import Menu from './Menu';

export default class HorizontalMegaMenu extends React.Component<IHorizontalMegaMenuProps, {}> {
  public render(): React.ReactElement<IHorizontalMegaMenuProps> {
    return (
      <React.Fragment>
        <HorizontalBar/>
        <Menu/>     
      </React.Fragment>
    );
  }
  componentDidMount(): void {
    SPComponentLoader.loadCss('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.1/css/all.min.css');
    
  }     
}



