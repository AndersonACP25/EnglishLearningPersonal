import React from 'react';
import Original from '@theme-original/Navbar';
import ConnectionBanner from '@site/src/components/Offline/ConnectionBanner';

export default function Navbar(){
  return <><Original/><ConnectionBanner/></>;
}
