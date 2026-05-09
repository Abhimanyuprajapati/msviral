import { useDispatch, useSelector } from 'react-redux';

// Wrapper hooks for compatibility with borrowed pages
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

