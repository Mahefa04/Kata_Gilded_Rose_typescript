export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED = 'Conjured Mana Cake';

const MAX_QUALITY = 50;
const MIN_QUALITY = 0;
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {

    function isNormalItem(item: Item): boolean {
      return item.name !== BACKSTAGE_PASSES &&
        item.name !== AGED_BRIE &&
        item.name !== SULFURAS &&
        item.name !== CONJURED;
    }

    function isSulfuras(item: Item): boolean {
      return item.name === SULFURAS;
    }

    function decreaseQuality(item: Item, amount: number): void {
      item.quality = Math.max(MIN_QUALITY, item.quality - amount);
    }

    function increaseQuality(item: Item): void {
      if (item.quality < MAX_QUALITY) {
        item.quality = item.quality + 1;
      }
    }

    function isBackStagePasses(item: Item): boolean {
      return item.name === BACKSTAGE_PASSES;
    }

    function isAgedBrie(item: Item): boolean {
      return item.name === AGED_BRIE;
    }

    function resetQualityAfterConcertPasses(item: Item): void {
      item.quality = MIN_QUALITY;
    }

    function isConjured(item: Item): boolean {
      return item.name === CONJURED;
    }

    function updateItemQuality(item: Item): void {
      if (isNormalItem(item)) {
        decreaseQuality(item, 1);
      } else if (isConjured(item)) {
        decreaseQuality(item, 2);
      } else {
        increaseQuality(item);

        if (isBackStagePasses(item)) {
          if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            increaseQuality(item);
          }

          if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            increaseQuality(item);
          }
        }
      }
    }

    function updateItemSellIn(item: Item): void {
      if (!isSulfuras(item)) {
        item.sellIn = item.sellIn - 1;
      }
    }

    function updateExpiredItemQuality(item: Item): void {
      if (item.sellIn >= 0) {
        return;
      }

      if (isBackStagePasses(item)) {
        resetQualityAfterConcertPasses(item);
        return;
      }

      if (isAgedBrie(item)) {
        increaseQuality(item);
        return;
      }

      if (isSulfuras(item)) {
        return;
      }

      if (isConjured(item)) {
        decreaseQuality(item, 2);
        return;
      }

      decreaseQuality(item, 1);
    }

    for (const item of this.items) {

      updateItemQuality(item);

      updateItemSellIn(item);

      updateExpiredItemQuality(item);
    }

    return this.items;
  }
}