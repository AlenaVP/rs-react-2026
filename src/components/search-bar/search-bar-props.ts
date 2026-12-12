import type { Query } from '../../interfaces/query';

export interface SearchBarProps {
  onSearch: (query: Query) => void;
}
