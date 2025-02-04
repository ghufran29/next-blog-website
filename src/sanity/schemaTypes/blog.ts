let blogCounter = 0;

const blogSchema = {
  name: "blog",
  title: "Blog",
  type: "document",
  fields: [
    {
      name: "id",
      title: "Blog ID",
      type: "number",
      readOnly: false,
      initialValue: () => blogCounter++,
    },
    {
      name: "title",
      title: "Title",
      type: "string",
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 100 },
    },
    {
      name: "image",
      title: "Blog Thumbnail",
      type: "image",
      options: { hotspot: true },
    },
    {
      name: "shortdescription",
      title: "Short Description",
      type: "text",
      options: { maxLength: 100, minLength: 70 },
    },
    {
      name: "content",
      title: "Content",
      type: "array",
      of: [{ type: "block" }],
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: ["Technology", "Startup", "AI", "Lifestyle"],
      },
    },
  ],
};

export default blogSchema;