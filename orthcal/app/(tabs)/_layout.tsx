import {
  NativeTabs,
  Icon,
  Label,
  Badge,
} from "expo-router/unstable-native-tabs";
import React from "react";

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Label>ДЕНЬ</Label>
        <Icon sf={"1.lane"} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="explore">
        <Label>НЕДЕЛЯ</Label>
        <Icon sf={"7.lane"} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="month">
        <Label>МЕСЯЦ</Label>
        <Icon sf={"calendar"} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="year">
        <Label>ГОД</Label>
        <Icon sf={"globe"} />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="search" role="search">
        <Label>Search</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
