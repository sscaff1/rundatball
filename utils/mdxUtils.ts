import fs from 'fs';
import path from 'path';
import { bundleMDX } from 'mdx-bundler';

export const POSTS_PATH = path.join(process.cwd(), 'posts');

export const COMPONENT_PATH = path.join(POSTS_PATH, 'components');

export const postFilePaths = fs
  .readdirSync(POSTS_PATH)
  .filter((folderPath) => /\.mdx?$/.test(folderPath));

export const prepareMdx = async (sourcePath: string) => {
  const componentPathForPost = path.join(COMPONENT_PATH, sourcePath);
  let postComponentDirectory: string[] = [];
  try {
    postComponentDirectory = fs.readdirSync(componentPathForPost);
  } catch (e) {
    console.log('No components for post');
  }
  const files = postComponentDirectory.reduce<Record<string, string>>((obj, compPath) => {
    const textContent = fs.readFileSync(path.join(componentPathForPost, compPath), 'utf-8');
    return {
      ...obj,
      [`./${compPath.replace(/\.js$/, '')}`]: textContent,
    };
  }, {});
  const mdxSource = fs.readFileSync(path.join(POSTS_PATH, sourcePath), 'utf-8');

  return bundleMDX({
    files,
    source: mdxSource,
  });
};

