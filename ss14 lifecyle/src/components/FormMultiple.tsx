import { Component } from "react";

type Product = {
  productId: string;
  productName: string;
  price: number;
  quantity: number;
};

type StateTypes = {
  product: Product;
};

export default class FormMultiple extends Component<object, StateTypes> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        productId: "",
        productName: "",
        price: 0,
        quantity: 0
      }
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    this.setState({
      product: {
        ...this.state.product,
        [name]: value,
      }
    });
  };

  handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    console.log("ProductInfo", this.state.product);
  };

  render() {
    return (
      <div>
        <h3>Thêm mới sản phẩm</h3>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label htmlFor="productId">Mã sản phẩm</label>
            <input
              onChange={this.handleChange}
              type="text"
              name="productId"
            />
          </div>
          <br />
          <div>
            <label htmlFor="productName">Tên sản phẩm</label>
            <input
              onChange={this.handleChange}
              type="text"
              name="productName"
            />
          </div>
          <br />
          <div>
            <label htmlFor="price">Giá</label>
            <input
              onChange={this.handleChange}
              type="text"
              name="price"
            />
          </div>
          <br />
          <div>
            <label htmlFor="quantity">Số lượng</label>
            <input
              onChange={this.handleChange}
              type="text"
              name="quantity"
            />
          </div>
          <br />
          <div>
            <button type="submit">Đăng ký</button>
          </div>
        </form>
      </div>
    );
  }
}