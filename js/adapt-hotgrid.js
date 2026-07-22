define([
    'core/js/adapt',
    'core/js/models/itemsComponentModel',
    './hotgridView',
    './lang/translation',
], function(Adapt, ItemsComponentModel, HotgridView, Translation) {
    Adapt.once("i18n:ready", function () {
      Translation.loadTranslations(Adapt);
    });

    return Adapt.register('hotgrid', {
        model: ItemsComponentModel,
        view: HotgridView
    });
});
