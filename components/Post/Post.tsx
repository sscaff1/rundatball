import Link from 'next/link';
import Image from 'next/image';
import cn from 'classnames';
import styles from './Post.module.css';

interface PostProps {
  date: string;
  description: string;
  img?: string;
  imgAlt?: string;
  slug: string;
  title: string;
}

const Post = ({ date, description, img, imgAlt, slug, title }: PostProps) => (
  <Link href={`/posts/${slug}`} className={styles.wrap}>
    <article className={styles.article}>
      {img ? (
        <div className={styles.imgWrap}>
          <Image src={img} fill alt={imgAlt || ''} style={{ objectFit: 'cover' }} />
        </div>
      ) : null}
      <div className={cn(styles.root, { [styles.withImg]: !!img })}>
        <p className={styles.title}>{title}</p>
        <small className={styles.date}>{date}</small>
        <p className={styles.description}>{description}</p>
      </div>
    </article>
  </Link>
);

export default Post;

