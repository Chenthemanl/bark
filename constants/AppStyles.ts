import { Platform, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from './Colors';

// Spacing system
const space = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

// Typography styles
const text = StyleSheet.create({
  h1: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: Colors.text.primary,
  },
  h2: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: Colors.text.primary,
  },
  body: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: Colors.text.primary,
  },
  small: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: Colors.text.secondary,
  },
});

// Button styles
const buttons = StyleSheet.create({
  primary: {
    backgroundColor: Colors.button.primary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: Colors.text.light,
  },
  secondary: {
    backgroundColor: Colors.button.secondary,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryText: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: Colors.text.primary,
  },
});

// Layout styles
const layout = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    height: 80, // Increased height
    backgroundColor: Colors.background,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 48 : 16,
    paddingHorizontal: space.lg,
    paddingBottom: space.md,
  },
  headerTitle: {
    ...text.h1,
  },
  headerIcon: {
    width: 24,
    height: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

// List item styles
const list = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: space.md,
    paddingHorizontal: space.lg,
    backgroundColor: Colors.background,
  },
  itemText: {
    flex: 1,
    marginLeft: space.md,
  },
});

// Export everything
export const AppStyles = {
  space,
  text,
  buttons,
  layout,
  list,
};

// Typography system
export const typography = {
  screenTitle: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  sectionHead: {
    fontSize: 20,
    fontWeight: '600' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '500' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  subhead: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  caption: {
    fontSize: 12,
    fontWeight: 'normal' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600' as const,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto' }),
  },
};

// 8dp Grid System
export const spacing = {
  xs: 4,    // Extra small
  sm: 8,    // Small
  md: 16,   // Medium
  lg: 24,   // Large
  xl: 32,   // Extra large
  xxl: 40,  // Double extra large
};

// Layout patterns for consistent screen structure
export const layouts: Record<string, ViewStyle> = {
  // Basic screen layouts
  screenBase: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  screenWithPadding: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: spacing.lg,
  },
  screenScroll: {
    flexGrow: 1,
    backgroundColor: Colors.background,
  },
  
  // Flex layouts
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  column: {
    flexDirection: 'column',
  },
  columnCenter: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
};

// Global styles based on the flat design system
export const globalStyles = StyleSheet.create({
  // Screen containers
  container: {
    ...layouts.screenBase,
  },
  containerWithPadding: {
    ...layouts.screenWithPadding,
  },

  // Header styles
  header: {
    backgroundColor: Colors.background,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    ...typography.screenTitle,
    color: Colors.text.primary,
  },

  // Card styles (flat design)
  card: {
    backgroundColor: Colors.background,
    borderRadius: spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  
  // Map card specific styles
  mapCard: {
    backgroundColor: Colors.background,
    borderRadius: spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
    margin: spacing.md,
  },

  // Button styles
  buttonPrimary: {
    backgroundColor: Colors.button.primary,
    borderRadius: spacing.sm,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSecondary: {
    backgroundColor: Colors.button.secondary,
    borderRadius: spacing.sm,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...typography.buttonText,
    color: Colors.text.light,
  },

  // Text styles
  title: {
    ...typography.screenTitle,
    color: Colors.text.primary,
    marginBottom: spacing.sm,
  },
  heading: {
    ...typography.sectionHead,
    color: Colors.text.primary,
    marginBottom: spacing.sm,
  },
  bodyText: {
    ...typography.body,
    color: Colors.text.primary,
  },
  subText: {
    ...typography.subhead,
    color: Colors.text.secondary,
  },

  // List styles
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  
  // Input styles
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: spacing.sm,
    padding: spacing.md,
    fontSize: typography.body.fontSize,
    color: Colors.text.primary,
  },
  
  // Avatar styles
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.border,
  },
  avatarLarge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.border,
  },

  // Badge styles
  badge: {
    backgroundColor: Colors.button.secondary,
    borderRadius: spacing.xs,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
  },
  badgeText: {
    ...typography.subhead,
    color: Colors.text.primary,
  },

  // Tab styles
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: Colors.primary,
  },
  tabText: {
    ...typography.subhead,
    color: Colors.text.secondary,
  },
  tabTextActive: {
    color: Colors.primary,
    fontWeight: '600' as const,
  },

  // List item variations
  listItemWithAvatar: {
    ...layouts.row,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  listItemWithIcon: {
    ...layouts.rowSpaceBetween,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  
  // Form styles
  formGroup: {
    marginBottom: spacing.md,
  },
  formLabel: {
    ...typography.subhead,
    color: Colors.text.secondary,
    marginBottom: spacing.xs,
  },
  formError: {
    ...typography.subhead,
    color: '#e11d48',
    marginTop: spacing.xs,
  },

  // Card variations
  cardRow: {
    ...layouts.row,
    backgroundColor: Colors.background,
    borderRadius: spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  cardHighlight: {
    backgroundColor: Colors.background,
    borderRadius: spacing.sm,
    borderWidth: 1,
    borderColor: Colors.primary,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },

  // Empty state
  emptyState: {
    ...layouts.center,
    padding: spacing.xl,
  },
  emptyStateText: {
    ...typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: spacing.md,
  },

  // Loading state
  loadingContainer: {
    ...layouts.center,
    flex: 1,
  },
  
  // Search bar
  searchBar: {
    ...layouts.row,
    backgroundColor: Colors.background,
    borderRadius: spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  searchInput: {
    ...typography.body,
    flex: 1,
    marginLeft: spacing.sm,
    color: Colors.text.primary,
  },
});
