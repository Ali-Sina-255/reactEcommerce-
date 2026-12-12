import { useAppSelector } from '@/redux/Hook';

const ProductList = () => {
  const { user } = useAppSelector((state) => state.user);
  return (
    <div>
      ProductList
      <p>Hello,{user.name}</p>
    </div>
  );
};

export default ProductList;
