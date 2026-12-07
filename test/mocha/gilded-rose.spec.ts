import { expect } from 'chai';
import { describe, it } from 'mocha';
import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  it('should verify normal item', () => {
    const gildedRose = new GildedRose([new Item('+5 Dexterity Vest', 10, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(9);
    expect(item.quality).to.equal(19);
  });

  it('should verify normal item after sell date', () => {
    const gildedRose = new GildedRose([new Item('+5 Dexterity Vest', 0, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(-1);
    expect(item.quality).to.equal(18);
  });

  it('should not decrease quality below zero after sell date', () => {
    const gildedRose = new GildedRose([new Item('+5 Dexterity Vest', 0, 0)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(-1);
    expect(item.quality).to.equal(0);
  });

  it('should verify Aged Brie', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 2, 0)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(1);
    expect(item.quality).to.equal(1);
  });

  it('should verify Aged Brie after sell date', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 0, 0)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(-1);
    expect(item.quality).to.equal(2);
  });

  it('should verify Aged Brie with 49 quality', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 2, 49)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(1);
    expect(item.quality).to.equal(50);
  });

  it('should not increase Aged Brie above 50 after sell date', () => {
    const gildedRose = new GildedRose([new Item('Aged Brie', 0, 50)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(-1);
    expect(item.quality).to.equal(50);
  });

  it('should verify Sulfuras', () => {
    const gildedRose = new GildedRose([new Item('Sulfuras, Hand of Ragnaros', 0, 80)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(0);
    expect(item.quality).to.equal(80);
  });

  it('should not change Sulfuras', () => {
    const gildedRose = new GildedRose([new Item('Sulfuras, Hand of Ragnaros', 10, 80)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(10);
    expect(item.quality).to.equal(80);
  });

  it('should verify backstage passes for items with more than 10 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(14);
    expect(item.quality).to.equal(21);
  });

  it('should verify backstage passes for items with 10 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(9);
    expect(item.quality).to.equal(22);
  });

  it('should verify backstage passes for items with 5 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(4);
    expect(item.quality).to.equal(23);
  });

  it('should verify backstage passes for items with 0 days to sell', () => {
    const gildedRose = new GildedRose([new Item ('Backstage passes to a TAFKAL80ETC concert', 0, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(-1);
    expect(item.quality).to.equal(0);
  });

  it('should verify backstage passes for items with 6 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 6, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(5);
    expect(item.quality).to.equal(22);
  });

  it('should verify backstage passes for items with 1 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 1, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(0);
    expect(item.quality).to.equal(23);
  });

  it('should verify backstage passes for items with 11 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 14, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(13);
    expect(item.quality).to.equal(21);
  });

  it('should verify backstage passes for items with 15 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 19, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(18);
    expect(item.quality).to.equal(21);
  });

  it('should verify backstage passes for items with 20 days to sell', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 20, 20)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(19);
    expect(item.quality).to.equal(21);
  });

  it('should verify backstage passes after sell date', () => {
    const gildedRose = new GildedRose([new Item ('Backstage passes to a TAFKAL80ETC concert', -1, 10)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(-2);
    expect(item.quality).to.equal(0);
  });

  it('should verify backstage passes with 49 quality', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(4);
    expect(item.quality).to.equal(50);
  });

  it('should not increase backstage pass above 50', () => {
    const gildedRose = new GildedRose([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 50)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(4);
    expect(item.quality).to.equal(50);
});

  it('should verify quality max', () => {
    const gildedRose = new GildedRose([new Item ('Aged Brie', 5, 50)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(4);
    expect(item.quality).to.equal(50);
  });

  it('should verify quality never negative', () => {
    const gildedRose = new GildedRose([new Item ('+5 Dexterity Vest', 5, 0)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(4);
    expect(item.quality).to.equal(0);
  });

  it('should verify conjured items degrade twice as fast', () => {
    const gildedRose = new GildedRose([new Item('Conjured Mana Cake', 3, 6)]);
    const items = gildedRose.updateQuality();
    const item = items[0];
    expect(item.sellIn).to.equal(2);
    expect(item.quality).to.equal(4);

  });
});
