define(function () {

  function loadTranslationFile(Adapt) {
    const globals = Adapt.course.get('_globals')._components['_hotgrid'];
    return {
      "adapt-hotgrid-ariaRegion": globals.ariaRegion,
    }
  }

  return { loadTranslationFile }
});
