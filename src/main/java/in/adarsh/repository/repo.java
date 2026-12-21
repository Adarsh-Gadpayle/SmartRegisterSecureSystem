

package in.adarsh.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import  in.adarsh.entity.User;

public interface repo extends JpaRepository<User, Long>{

 
 
	User findByName(String username);

	
}
