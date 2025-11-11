/**
 * Custom Hooks
 * useAppDispatch and useAppSelector for typed Redux access
 */

import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

/**
 * Typed dispatch hook
 * Use instead of plain `useDispatch` for type safety
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/**
 * Typed selector hook
 * Use instead of plain `useSelector` for type safety
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
