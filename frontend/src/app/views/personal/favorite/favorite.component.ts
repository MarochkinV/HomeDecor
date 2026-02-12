import { Component, OnInit } from '@angular/core';
import { FavoriteService } from "../../../shared/services/favorite.service";
import { DefaultResponseType } from "../../../../types/default-response.type";
import { FavoriteType } from "../../../../types/favorite.type";
import { environment } from "../../../../environments/environment";
import { CartService } from "../../../shared/services/cart.service";
import { CartType } from "../../../../types/cart.type";

interface FavoriteWithCart extends FavoriteType {
  countInCart?: number;
}

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit {
  products: FavoriteWithCart[] = [];
  serverStaticPath = environment.serverStaticPath;

  constructor(
    private favoriteService: FavoriteService,
    private cartService: CartService,
  ) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  removeFromFavorites(id: string): void {
    this.favoriteService.removeFavorite(id)
      .subscribe((data: DefaultResponseType) => {
        if (data.error) {
          throw new Error(data.message);
        }

        this.products = this.products.filter(item => item.id !== id);
      });
  }

  addToCart(product: FavoriteWithCart): void {
    this.cartService.updateCart(product.id, 1)
      .subscribe((data: CartType | DefaultResponseType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }

        product.countInCart = 1;
      });
  }

  removeFromCart(product: FavoriteWithCart): void {
    this.cartService.updateCart(product.id, 0)
      .subscribe((data: CartType | DefaultResponseType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }

        product.countInCart = 0;
      });
  }

  updateCount(product: FavoriteWithCart, value: number): void {
    if (product.countInCart) {
      this.cartService.updateCart(product.id, value)
        .subscribe((data: CartType | DefaultResponseType) => {
          if ((data as DefaultResponseType).error !== undefined) {
            throw new Error((data as DefaultResponseType).message);
          }
          product.countInCart = value;
        });
    }
  }

  private loadFavorites(): void {
    this.favoriteService.getFavorites()
      .subscribe((data: FavoriteType[] | DefaultResponseType) => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error = (data as DefaultResponseType).message;
          throw new Error(error);
        }

        this.products = (data as FavoriteType[]).map(item => ({
          ...item
        })) as FavoriteWithCart[];

        this.loadCart();
      });
  }

  private loadCart(): void {
    this.cartService.getCart()
      .subscribe((cartData: CartType | DefaultResponseType) => {
        if ((cartData as DefaultResponseType).error !== undefined) {
          throw new Error((cartData as DefaultResponseType).message);
        }

        const cartDataResponse = cartData as CartType;

        if (cartDataResponse && this.products.length > 0) {
          this.products = this.products.map(product => {
            const productInCart = cartDataResponse.items.find(item => item.product.id === product.id);
            if (productInCart) {
              product.countInCart = productInCart.quantity;
            } else {
              product.countInCart = 0;
            }
            return product;
          });
        }
      });
  }
}
