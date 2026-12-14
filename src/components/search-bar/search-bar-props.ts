import type { Query } from '../../types/query';

export interface SearchBarProps {
  onSearch: (query: Query) => void;
}
