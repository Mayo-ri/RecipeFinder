import React, { useState, useMemo } from 'react';

function CookLater({ watchList, setWatchList, handleRemoveFromWatchList}) {
  const [search, setSearch] = useState('');
  const [selectedArea, setSelectedArea] = useState('All');

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const handleAreaFilter = (area) => {
    setSelectedArea(area);
  };

  const areaOptions = useMemo(() => {
    const areas = new Set();
    watchList?.forEach((item) => {
      if (item?.strArea) areas.add(item.strArea);
    });
    return ['All', ...Array.from(areas)];
  }, [watchList]);

  const filteredList = watchList
    ?.filter((obj) => obj && obj.strMeal)
    .filter((obj) =>
      obj.strMeal.toLowerCase().includes(search.toLowerCase())
    )
    .filter((obj) =>
      selectedArea === 'All' ? true : obj.strArea === selectedArea
    );

  return (
    <>
    
      <div className="flex flex-wrap justify-center gap-3 my-6">
        {areaOptions.map((area) => (
          <button
            key={area}
            onClick={() => handleAreaFilter(area)}
            className={`px-4 py-1 rounded-full border transition duration-200 ${
              selectedArea == area
                ? 'bg-green-500 text-white '
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {area}
          </button>
        ))}
      </div>


      <div className="flex my-4 justify-center">
        <input
          onChange={handleSearch}
          value={search}
          type="text"
          placeholder="Search Recipe"
          className="text-white bg-gray-400 px-[10px] py-[7px] w-60 rounded border border-[rgba(246,238,238,0.5)]"
        />
      </div>

    
      <div className="rounded-lg overflow-hidden border border-gray-100 m-10">
        <table className="w-full text-center">
          <thead className="border-b-2">
            <tr>
              <th className="py-2">Name</th>
              <th className="py-2">Area</th>
              <th className="py-2">Tags</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredList?.length > 0 ? (
              filteredList.map((obj) => (
                <tr className="border-b" key={obj.idMeal} >
                  <td className="flex items-center px-6 py-4">
                    <img
                      className="h-[6rem] w-[10rem] object-cover"
                      src={obj.strMealThumb}
                      alt={obj.strMeal}
                    />
                    <div className="mx-6 font-semibold">{obj.strMeal}</div>
                  </td>
                  <td>{obj.strArea || 'N/A'}</td>
                  <td>{obj.strTags || 'N/A'}</td>
                  <td>
                    <button
                      onClick={(e) => {
                        // e.stopPropagation();
                        handleRemoveFromWatchList(obj)}}
                      className="px-3 py-1 text-white bg-red-600 rounded hover:bg-red-800 cursor-pointer transition duration-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="py-6 text-gray-500">
                  No recipes found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default CookLater;
