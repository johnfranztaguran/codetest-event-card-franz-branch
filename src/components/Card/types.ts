import { EventPropsType } from '../../utils/types';

export type ComponentPropsType = {
  event: EventPropsType;
  onSelect: (event: EventPropsType) => void;
};
