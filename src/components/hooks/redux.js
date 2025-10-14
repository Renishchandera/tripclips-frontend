// hooks/redux.js
import { useDispatch, useSelector } from 'react-redux';
//import { RootState, AppDispatch } from '../../store/store';

export const useAppDispatch = useDispatch;
export const useAppSelector = useSelector;