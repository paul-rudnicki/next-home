export const mapMainMenuItems = (items) => {
  return items.map((item) => ({
    id: item.menuItem.destination.id,
    label: item.menuItem.label,
    uri: item.menuItem.destination.uri,
    items: (item.items || []).map((subItem) => ({
      id: subItem.destination.id,
      label: subItem.label,
      uri: subItem.destination.uri,
    })),
  }));
};
